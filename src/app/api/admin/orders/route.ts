import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: true,
        blueprint: true
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ success: true, orders });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { id, status } = await req.json();
    const order = await prisma.order.update({
      where: { id },
      data: { status }
    });

    await prisma.auditLog.create({
      data: {
        action: `ADMIN_UPDATE_ORDER_STATUS_${status}`,
        adminId: "sovereign_admin",
        details: JSON.stringify({ entity: "Order", entityId: order.id, newStatus: status })
      }
    });

    return NextResponse.json({ success: true, order });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
