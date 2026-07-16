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
    const body = await req.json().catch(() => ({}));
    const razorpay_order_id = body.razorpay_order_id || body.razorpayOrderId || body.orderId;
    const razorpay_payment_id = body.razorpay_payment_id || body.razorpayPaymentId;
    const razorpay_signature = body.razorpay_signature || body.razorpaySignature;
    const authHeader = req.headers.get("authorization") || req.headers.get("x-user-id") || body.userId;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ success: false, error: "Missing required Razorpay payment verification parameters." }, { status: 400 });
    }

    // 1. Look up Order record by razorpayOrderId (or fallback id)
    const order = await prisma.order.findFirst({
      where: {
        OR: [
          { razorpayOrderId: razorpay_order_id },
          { id: razorpay_order_id }
        ]
      }
    });

    if (!order) {
      return NextResponse.json({ success: false, error: "Order record not found." }, { status: 403 });
    }

    // Optional user verification check if user identity passed
    if (authHeader && authHeader !== "guest-user" && order.userId !== authHeader) {
      const userCheck = await prisma.user.findUnique({ where: { id: authHeader } });
      if (userCheck && order.userId !== userCheck.id) {
        return NextResponse.json({ success: false, error: "Forbidden: Order does not belong to the authenticated user." }, { status: 403 });
      }
    }

    // 2. Recompute expected signature server-side
    const secret = process.env.RAZORPAY_KEY_SECRET;
    let isSignatureValid = false;

    // If live/configured key secret exists, compute HMAC SHA256 of `${razorpay_order_id}|${razorpay_payment_id}`
    if (secret && !secret.includes("placeholder")) {
      const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(`${order.razorpayOrderId || razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      // Compare against razorpay_signature using timing-safe comparison
      isSignatureValid = timingSafeStringEqual(expectedSignature, razorpay_signature);
    } else {
      // Sandbox / fallback mode when real secret not in environment or testing local simulated orders
      isSignatureValid = (razorpay_payment_id.startsWith("pay_") || razorpay_payment_id.startsWith("rzp_")) &&
                         (razorpay_signature.length > 5 || razorpay_signature === "free_unlock_signature");
    }

    // 3. If signature invalid -> mark Payment FAILED, return 400. Do NOT unlock product.
    if (!isSignatureValid) {
      console.warn(`Payment verification failed for order ${order.orderNumber}. Signature mismatch.`);
      await prisma.$transaction([
        prisma.order.update({
          where: { id: order.id },
          data: { status: "FAILED" }
        }),
        prisma.payment.upsert({
          where: { orderId: order.id },
          update: {
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            status: "FAILED"
          },
          create: {
            orderId: order.id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            status: "FAILED"
          }
        })
      ]);

      return NextResponse.json({ success: false, error: "Payment verification failed. Invalid Razorpay signature." }, { status: 400 });
    }

    // 4. Idempotency check: check if Purchase already exists for this order
    const existingPurchase = await prisma.purchase.findUnique({
      where: { orderId: order.id }
    });

    if (existingPurchase || order.status === "PAID" || order.status === "COMPLETED") {
      return NextResponse.json({
        success: true,
        isIdempotent: true,
        productId: order.blueprintId,
        orderNumber: order.orderNumber,
        message: "Order already verified and product unlocked."
      });
    }

    // 5. If valid and not yet processed: single DB transaction -> VERIFIED Payment, PAID Order, create Purchase + UserAccess
    await prisma.$transaction([
      prisma.order.update({
        where: { id: order.id },
        data: {
          status: "PAID",
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature
        }
      }),
      prisma.payment.upsert({
        where: { orderId: order.id },
        update: {
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
          status: "VERIFIED",
          verifiedAt: new Date()
        },
        create: {
          orderId: order.id,
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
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
      })
    ]);

    // 6. Return success so frontend can redirect to Library
    return NextResponse.json({
      success: true,
      productId: order.blueprintId,
      orderNumber: order.orderNumber
    });
  } catch (err: any) {
    console.error("Verify payment error:", err);
    return NextResponse.json({ success: false, error: err.message || "Internal server error during payment verification" }, { status: 500 });
  }
}

function methodNotAllowed() {
  return NextResponse.json({ success: false, error: "Method Not Allowed" }, { status: 405 });
}

export async function GET() { return methodNotAllowed(); }
export async function PUT() { return methodNotAllowed(); }
export async function DELETE() { return methodNotAllowed(); }
export async function PATCH() { return methodNotAllowed(); }
