import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function GET() {
  try {
    const settings = await prisma.siteSetting.findMany({
      orderBy: { key: "asc" }
    });
    return NextResponse.json({ success: true, settings });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { key, value } = await req.json();
    if (!key || !value) {
      return NextResponse.json({ success: false, error: "Key and value required" }, { status: 400 });
    }

    const valueStr = typeof value === "object" ? JSON.stringify(value) : value;

    const setting = await prisma.siteSetting.upsert({
      where: { key },
      update: {
        value: valueStr
      },
      create: {
        key,
        value: valueStr
      }
    });

    await prisma.auditLog.create({
      data: {
        action: `ADMIN_UPDATE_SETTING_${key.toUpperCase()}`,
        adminId: "sovereign_admin",
        details: JSON.stringify({ entity: "SiteSetting", entityId: setting.id, key, updatedValue: valueStr })
      }
    });

    return NextResponse.json({ success: true, setting });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
