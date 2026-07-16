import React from "react";
import { PrismaClient } from "@prisma/client";
import { HomeContent } from "@/components/home/HomeContent";

// Singleton prisma client for clean dev performance
const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export const revalidate = 0; // Ensure fresh data on each load

export default async function HomePage() {
  const blueprints = await prisma.blueprint.findMany({
    where: { isEnabled: true },
    orderBy: { createdAt: "asc" }
  });

  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
    take: 12
  });

  const cmsSetting = await prisma.siteSetting.findUnique({
    where: { key: "homepage_cms" }
  });

  let cmsData = {
    heroHeadline: "Unlock Your Genetic Potential",
    heroSubtitle: "Scientifically organized premium blueprints designed to help you optimize your appearance, confidence and self-improvement journey.",
    ctaPrimaryText: "Unlock Collection (₹29)",
    ctaSecondaryText: "Browse Blueprints",
    bannerText: "⚡ LIMITED FOUNDER LAUNCH: 90% OFF ALL BLUEPRINTS TODAY ONLY (₹29 vs ₹299)"
  };

  if (cmsSetting?.value) {
    try {
      const parsed = JSON.parse(cmsSetting.value);
      cmsData = { ...cmsData, ...parsed };
    } catch (e) {
      console.error("Error parsing CMS setting:", e);
    }
  }

  return <HomeContent blueprints={blueprints} reviews={reviews} cms={cmsData} />;
}
