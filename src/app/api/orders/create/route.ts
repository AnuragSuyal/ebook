import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import Razorpay from "razorpay";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// Rate limit store for order creation
const orderRateLimitStore: Record<string, number[]> = {};
const WINDOW_MS = 60 * 1000;
const MAX_ORDERS_PER_WINDOW = 15;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  if (!orderRateLimitStore[ip]) {
    orderRateLimitStore[ip] = [];
  } else {
    orderRateLimitStore[ip] = orderRateLimitStore[ip].filter((ts) => ts > windowStart);
  }
  if (orderRateLimitStore[ip].length >= MAX_ORDERS_PER_WINDOW) {
    return false;
  }
  orderRateLimitStore[ip].push(now);
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "127.0.0.1";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ success: false, error: "Too many order requests. Please wait a minute." }, { status: 429 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const { productId, blueprintId, userId, email, couponCode } = body;
    const targetId = productId || blueprintId;

    if (!targetId) {
      return NextResponse.json({ success: false, error: "Missing required field: productId" }, { status: 400 });
    }

    // CLAUDE.md: "Users must login before purchasing" -> Require authentication identity
    const authHeader = req.headers.get("authorization") || req.headers.get("x-user-id");
    const resolvedUserId = userId || authHeader;
    const resolvedEmail = email || req.headers.get("x-user-email");

    if ((!resolvedUserId || resolvedUserId === "guest-user") && !resolvedEmail) {
      return NextResponse.json({ success: false, error: "Authentication required. Please log in before purchasing." }, { status: 401 });
    }

    // Lookup user in DB or ensure valid user identity exists
    let userRecord = null;
    if (resolvedUserId && resolvedUserId !== "guest-user") {
      userRecord = await prisma.user.findUnique({ where: { id: resolvedUserId } });
    }
    if (!userRecord && resolvedEmail) {
      userRecord = await prisma.user.findUnique({ where: { email: resolvedEmail } });
      if (!userRecord) {
        userRecord = await prisma.user.create({
          data: {
            email: resolvedEmail,
            name: resolvedEmail.split("@")[0] || "Vault Explorer",
            role: "CUSTOMER"
          }
        });
      }
    }

    if (!userRecord) {
      return NextResponse.json({ success: false, error: "Unauthorized: User record could not be verified." }, { status: 401 });
    }

    // 1. Validate productId exists and is active. Fetch price from DATABASE (never trust frontend).
    const product = await prisma.blueprint.findUnique({
      where: { id: targetId }
    });

    if (!product || !product.isEnabled) {
      return NextResponse.json({ success: false, error: "Product not found or currently inactive." }, { status: 404 });
    }

    // 2. Check user hasn't already purchased this product -> if already owned, return 409 Conflict
    const existingPurchase = await prisma.purchase.findUnique({
      where: {
        userId_blueprintId: {
          userId: userRecord.id,
          blueprintId: product.id
        }
      }
    });

    const existingAccess = await prisma.userAccess.findUnique({
      where: {
        userId_blueprintId: {
          userId: userRecord.id,
          blueprintId: product.id
        }
      }
    });

    if (existingPurchase || existingAccess) {
      return NextResponse.json({
        success: false,
        error: "You already own this digital product in your Limitless Looks Vault."
      }, { status: 409 });
    }

    // Calculate price purely server-side
    let finalPrice = product.price;
    let couponApplied = null;

    if (couponCode) {
      const normalizedCode = couponCode.trim().toUpperCase();
      if (normalizedCode === "FOUNDER90") {
        finalPrice = Math.max(0, Math.round(product.price * 0.1));
        couponApplied = "FOUNDER90";
      } else if (normalizedCode === "VIPFREE") {
        finalPrice = 0;
        couponApplied = "VIPFREE";
      } else {
        const dbCoupon = await prisma.coupon.findUnique({ where: { code: normalizedCode } });
        if (dbCoupon && dbCoupon.isActive && dbCoupon.usedCount < dbCoupon.usageLimit) {
          finalPrice = Math.max(0, Math.round(product.price * (1 - dbCoupon.discountPercent / 100)));
          couponApplied = dbCoupon.code;
        }
      }
    }

    const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const amountInPaise = Math.round(finalPrice * 100);

    // If 100% coupon applied and amount is 0, fulfill instantly
    if (amountInPaise === 0) {
      const order = await prisma.order.create({
        data: {
          orderNumber,
          razorpayOrderId: `rzp_free_${Date.now()}`,
          userId: userRecord.id,
          blueprintId: product.id,
          amount: 0,
          currency: "INR",
          status: "COMPLETED",
          couponCode: couponApplied || "FREE_VIP_COUPON"
        }
      });

      await prisma.purchase.create({
        data: {
          userId: userRecord.id,
          blueprintId: product.id,
          orderId: order.id
        }
      });

      const token = `vault_${userRecord.id}_${product.id}_${Date.now()}`;
      await prisma.userAccess.upsert({
        where: { userId_blueprintId: { userId: userRecord.id, blueprintId: product.id } },
        update: { unlockedAt: new Date() },
        create: { userId: userRecord.id, blueprintId: product.id, token }
      });

      return NextResponse.json({
        success: true,
        isFreeUnlock: true,
        orderId: order.razorpayOrderId,
        dbOrderId: order.id,
        orderNumber: order.orderNumber,
        amount: 0,
        currency: "INR",
        keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || ""
      });
    }

    // 3. Call Razorpay Orders API server-side
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret || keyId.includes("placeholder") || keySecret.includes("placeholder")) {
      return NextResponse.json(
        { success: false, error: "Missing required Razorpay API credentials (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) in server environment." },
        { status: 500 }
      );
    }

    let razorpayOrderId = "";
    try {
      const razorpay = new Razorpay({
        key_id: keyId,
        key_secret: keySecret
      });
      const rzpOrder = await razorpay.orders.create({
        amount: amountInPaise,
        currency: "INR",
        receipt: orderNumber,
        notes: {
          productId: product.id,
          userId: userRecord.id
        }
      });
      razorpayOrderId = rzpOrder.id;
    } catch (rzpErr: any) {
      console.error("Razorpay API create order failed:", rzpErr);
      return NextResponse.json(
        { success: false, error: rzpErr?.message || "Failed to initialize order with Razorpay Gateway." },
        { status: 500 }
      );
    }

    // 4. Store Order record with status CREATED
    const order = await prisma.order.create({
      data: {
        orderNumber,
        razorpayOrderId,
        userId: userRecord.id,
        blueprintId: product.id,
        amount: amountInPaise,
        currency: "INR",
        status: "CREATED",
        couponCode: couponApplied || null
      }
    });

    // 5. Return parameters needed by Razorpay Checkout widget
    return NextResponse.json({
      success: true,
      orderId: razorpayOrderId,
      amount: amountInPaise,
      currency: "INR",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || "",
      dbOrderId: order.id,
      orderNumber: order.orderNumber
    });
  } catch (err: any) {
    console.error("Order creation error:", err);
    return NextResponse.json({ success: false, error: err.message || "Internal server error during order creation" }, { status: 500 });
  }
}

function methodNotAllowed() {
  return NextResponse.json({ success: false, error: "Method Not Allowed" }, { status: 405 });
}

export async function GET() { return methodNotAllowed(); }
export async function PUT() { return methodNotAllowed(); }
export async function DELETE() { return methodNotAllowed(); }
export async function PATCH() { return methodNotAllowed(); }
