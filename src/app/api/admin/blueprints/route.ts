import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function GET() {
  try {
    const blueprints = await prisma.blueprint.findMany({
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ success: true, blueprints });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const blueprint = await prisma.blueprint.create({
      data: {
        slug: data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: data.title,
        tagline: data.tagline || "",
        description: data.description || "",
        price: Number(data.price) || 29,
        originalPrice: Number(data.originalPrice) || 299,
        pages: Number(data.pages) || 100,
        coverUrl: data.coverUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
        whatYouWillLearn: JSON.stringify(data.whatYouWillLearn || ["Genetically aligned facial architecture", "Protocols & daily checklist"]),
        modules: JSON.stringify(data.modules || [{ title: "Module 1: Foundations", chapters: ["Anatomy 101"] }]),
        targetAudience: JSON.stringify(data.targetAudience || ["Men seeking elite facial aesthetics"]),
        faqs: JSON.stringify(data.faqs || [{ q: "How fast is delivery?", a: "Instant 3 second delivery after ₹29 verification." }]),
        previewContent: JSON.stringify(data.previewContent || [{ pageNumber: 1, title: "Anatomy Overview", content: "Introduction to genetic potential." }]),
        isEnabled: data.isEnabled !== undefined ? data.isEnabled : true
      }
    });

    await prisma.auditLog.create({
      data: {
        action: "ADMIN_CREATE_BLUEPRINT",
        adminId: "sovereign_admin",
        details: JSON.stringify({ entity: "Blueprint", entityId: blueprint.id, title: blueprint.title })
      }
    });

    return NextResponse.json({ success: true, blueprint });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    const { id, ...updateFields } = data;

    if (updateFields.whatYouWillLearn && Array.isArray(updateFields.whatYouWillLearn)) {
      updateFields.whatYouWillLearn = JSON.stringify(updateFields.whatYouWillLearn);
    }
    if (updateFields.modules && Array.isArray(updateFields.modules)) {
      updateFields.modules = JSON.stringify(updateFields.modules);
    }
    if (updateFields.targetAudience && Array.isArray(updateFields.targetAudience)) {
      updateFields.targetAudience = JSON.stringify(updateFields.targetAudience);
    }
    if (updateFields.faqs && Array.isArray(updateFields.faqs)) {
      updateFields.faqs = JSON.stringify(updateFields.faqs);
    }
    if (updateFields.previewContent && Array.isArray(updateFields.previewContent)) {
      updateFields.previewContent = JSON.stringify(updateFields.previewContent);
    }

    const blueprint = await prisma.blueprint.update({
      where: { id },
      data: updateFields
    });

    await prisma.auditLog.create({
      data: {
        action: "ADMIN_UPDATE_BLUEPRINT",
        adminId: "sovereign_admin",
        details: JSON.stringify({ entity: "Blueprint", entityId: blueprint.id, title: blueprint.title })
      }
    });

    return NextResponse.json({ success: true, blueprint });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "Missing ID" }, { status: 400 });

    await prisma.blueprint.delete({ where: { id } });
    return NextResponse.json({ success: true, id });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
