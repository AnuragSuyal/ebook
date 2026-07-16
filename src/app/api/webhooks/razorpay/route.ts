import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

function timingSafeStringEqual(a: string, b: string): boolean {
  try {
    const bufA = Buffer.from(a, "utf8");
    const bufB = Buffer.from(b, "utf8");
    if (bufA.length !== bufB.length) {
      return false;
    }
    return crypto.timingSafeEqual(bufA, bufB);
  } catch (e) {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    // CRITICAL: Must read raw body via req.text() BEFORE any JSON parsing,
    // otherwise exact byte signature check will fail against x-razorpay-signature.
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

    if (!secret || secret.includes("placeholder")) {
      return NextResponse.json(
        { success: false, error: "Missing required RAZORPAY_WEBHOOK_SECRET in server environment." },
        { status: 500 }
      );
    }

    if (!signature) {
      await prisma.auditLog.create({
        data: {
          action: "WEBHOOK_VERIFICATION_FAILED",
          adminId: "system_razorpay_webhook",
          details: JSON.stringify({ reason: "Missing x-razorpay-signature header" })
        }
      }).catch(() => {});
      return NextResponse.json({ success: false, error: "Missing x-razorpay-signature header" }, { status: 400 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

    // All signature comparisons must use timing-safe comparison per CLAUDE.md
    if (!timingSafeStringEqual(expectedSignature, signature)) {
      await prisma.auditLog.create({
        data: {
          action: "WEBHOOK_VERIFICATION_FAILED",
          adminId: "system_razorpay_webhook",
          details: JSON.stringify({ reason: "HMAC SHA256 timing-safe mismatch" })
        }
      }).catch(() => {});
      return NextResponse.json({ success: false, error: "Invalid webhook signature" }, { status: 400 });
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event;
    const paymentEntity = payload.payload?.payment?.entity || {};
    const razorpayOrderId = paymentEntity.order_id;
    const razorpayPaymentId = paymentEntity.id;

    // Handle payment.captured event (Authoritative source of truth for order fulfillment)
    if (event === "payment.captured" || event === "order.paid") {
      if (!razorpayOrderId) {
        await prisma.auditLog.create({
          data: {
            action: "WEBHOOK_MISSING_ORDER_ID",
            adminId: "system_razorpay_webhook",
            details: JSON.stringify({ event, razorpayPaymentId })
          }
        }).catch(() => {});
        return NextResponse.json({ success: false, error: "No order_id in webhook payload" }, { status: 400 });
      }

      const order = await prisma.order.findFirst({
        where: { razorpayOrderId }
      });

      if (!order) {
        await prisma.auditLog.create({
          data: {
            action: "WEBHOOK_ORDER_NOT_FOUND",
            adminId: "system_razorpay_webhook",
            details: JSON.stringify({ event, razorpayOrderId, razorpayPaymentId })
          }
        }).catch(() => {});
        return NextResponse.json({ success: false, error: `Order not found: ${razorpayOrderId}` }, { status: 400 });
      }

      // Same idempotency check as verify API -> if already fulfilled, return 200 without double-inserting
      const existingPurchase = await prisma.purchase.findUnique({
        where: { orderId: order.id }
      });

      if (existingPurchase || order.status === "PAID" || order.status === "COMPLETED") {
        return NextResponse.json({ success: true, status: "ok", isIdempotent: true });
      }

      // Process fulfillment in a single atomic transaction
      await prisma.$transaction([
        prisma.order.update({
          where: { id: order.id },
          data: {
            status: "PAID",
            razorpayPaymentId
          }
        }),
        prisma.payment.upsert({
          where: { orderId: order.id },
          update: {
            razorpayPaymentId,
            razorpaySignature: signature || "webhook_captured",
            status: "VERIFIED",
            verifiedAt: new Date()
          },
          create: {
            orderId: order.id,
            razorpayPaymentId,
            razorpaySignature: signature || "webhook_captured",
            status: "VERIFIED",
            verifiedAt: new Date()
          }
        }),
        prisma.purchase.upsert({
          where: { orderId: order.id },
          update: {},
          create: {
            userId: order.userId,
            blueprintId: order.blueprintId,
            orderId: order.id
          }
        }),
        prisma.userAccess.upsert({
          where: {
            userId_blueprintId: {
              userId: order.userId,
              blueprintId: order.blueprintId
            }
          },
          update: { unlockedAt: new Date() },
          create: {
            userId: order.userId,
            blueprintId: order.blueprintId,
            token: `vault_${order.userId}_${order.blueprintId}_${Date.now()}`
          }
        }),
        prisma.auditLog.create({
          data: {
            action: "WEBHOOK_PAYMENT_CAPTURED",
            adminId: "system_razorpay_webhook",
            details: JSON.stringify({ event, razorpayPaymentId, orderNumber: order.orderNumber, status: "PAID" })
          }
        })
      ]);

      return NextResponse.json({ success: true, status: "ok" });
    }

    // Handle payment.failed event
    if (event === "payment.failed") {
      if (razorpayOrderId) {
        const order = await prisma.order.findFirst({ where: { razorpayOrderId } });
        if (order) {
          await prisma.$transaction([
            prisma.order.update({
              where: { id: order.id },
              data: { status: "FAILED", razorpayPaymentId }
            }),
            prisma.payment.upsert({
              where: { orderId: order.id },
              update: {
                razorpayPaymentId,
                razorpaySignature: signature || "webhook_failed",
                status: "FAILED"
              },
              create: {
                orderId: order.id,
                razorpayPaymentId,
                razorpaySignature: signature || "webhook_failed",
                status: "FAILED"
              }
            }),
            prisma.auditLog.create({
              data: {
                action: "WEBHOOK_PAYMENT_FAILED",
                adminId: "system_razorpay_webhook",
                details: JSON.stringify({ event, razorpayPaymentId, orderNumber: order.orderNumber })
              }
            })
          ]);
        }
      }
      return NextResponse.json({ success: true, status: "ok" });
    }

    // Return 200 OK for other unhandled Razorpay events to prevent retries
    return NextResponse.json({ success: true, status: "ignored_event" });
  } catch (err: any) {
    console.error("Razorpay webhook processing error:", err);
    return NextResponse.json({ success: false, error: err.message || "Webhook handling failed" }, { status: 500 });
  }
}

function methodNotAllowed() {
  return NextResponse.json({ success: false, error: "Method Not Allowed" }, { status: 405 });
}

export async function GET() { return methodNotAllowed(); }
export async function PUT() { return methodNotAllowed(); }
export async function DELETE() { return methodNotAllowed(); }
export async function PATCH() { return methodNotAllowed(); }
