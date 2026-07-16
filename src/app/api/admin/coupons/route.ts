import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function GET() {
  try {
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ success: true, coupons });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const coupon = await prisma.coupon.create({
      data: {
        code: data.code.trim().toUpperCase(),
        discountPercent: Number(data.discountPercent || data.discountValue) || 90,
        usageLimit: Number(data.usageLimit || data.maxUses) || 500,
        isActive: data.isActive !== undefined ? data.isActive : true
      }
    });

    await prisma.auditLog.create({
      data: {
        action: "ADMIN_CREATE_COUPON",
        adminId: "sovereign_admin",
        details: JSON.stringify({ entity: "Coupon", entityId: coupon.id, code: coupon.code, discountPercent: coupon.discountPercent })
      }
    });

    return NextResponse.json({ success: true, coupon });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "Missing ID" }, { status: 400 });

    await prisma.coupon.delete({ where: { id } });
    return NextResponse.json({ success: true, id });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
