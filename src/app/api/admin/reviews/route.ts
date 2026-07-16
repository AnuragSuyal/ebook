import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function GET() {
  try {
    const reviews = await prisma.review.findMany({
      include: { blueprint: true },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ success: true, reviews });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    let blueprintId = data.blueprintId;
    if (!blueprintId) {
      const firstBp = await prisma.blueprint.findFirst();
      if (firstBp) blueprintId = firstBp.id;
      else {
        return NextResponse.json({ success: false, error: "Missing required blueprintId for review" }, { status: 400 });
      }
    }

    const review = await prisma.review.create({
      data: {
        userName: data.userName || "Verified Member",
        userAvatar: data.userAvatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
        rating: Number(data.rating) || 5,
        comment: data.comment || "",
        verified: data.verified !== undefined ? data.verified : (data.isVerified !== undefined ? data.isVerified : true),
        blueprintId
      }
    });

    await prisma.auditLog.create({
      data: {
        action: "ADMIN_CREATE_REVIEW",
        adminId: "sovereign_admin",
        details: JSON.stringify({ entity: "Review", entityId: review.id, userName: review.userName, rating: review.rating })
      }
    });

    return NextResponse.json({ success: true, review });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "Missing ID" }, { status: 400 });

    await prisma.review.delete({ where: { id } });
    return NextResponse.json({ success: true, id });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
