import React from "react";
import { PrismaClient } from "@prisma/client";
import { notFound } from "next/navigation";
import { BlueprintDetailClient } from "@/components/blueprints/BlueprintDetailClient";
import type { Metadata } from "next";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const blueprint = await prisma.blueprint.findUnique({
    where: { slug: resolvedParams.slug }
  });

  if (!blueprint) {
    return { title: "Blueprint Not Found | Limitless Looks" };
  }

  return {
    title: `${blueprint.title} (${blueprint.pages} Pages) | Limitless Looks Vault`,
    description: blueprint.description,
    openGraph: {
      title: `${blueprint.title} | Limitless Looks Vault`,
      description: blueprint.description,
      images: [blueprint.coverUrl]
    }
  };
}

export default async function BlueprintDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const blueprint = await prisma.blueprint.findUnique({
    where: { slug: resolvedParams.slug }
  });

  if (!blueprint || !blueprint.isEnabled) {
    notFound();
  }

  const parsedLearn = typeof blueprint.whatYouWillLearn === "string" ? JSON.parse(blueprint.whatYouWillLearn) : blueprint.whatYouWillLearn;
  const parsedModules = typeof blueprint.modules === "string" ? JSON.parse(blueprint.modules) : blueprint.modules;
  const parsedAudience = typeof blueprint.targetAudience === "string" ? JSON.parse(blueprint.targetAudience) : blueprint.targetAudience;
  const parsedFaqs = typeof blueprint.faqs === "string" ? JSON.parse(blueprint.faqs) : blueprint.faqs;
  const parsedPreview = typeof blueprint.previewContent === "string" ? JSON.parse(blueprint.previewContent) : blueprint.previewContent;

  return (
    <BlueprintDetailClient
      blueprint={blueprint}
      modules={parsedModules}
      whatYouWillLearn={parsedLearn}
      targetAudience={parsedAudience}
      faqs={parsedFaqs}
      previewPages={parsedPreview}
    />
  );
}
