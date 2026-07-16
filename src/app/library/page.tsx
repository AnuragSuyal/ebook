import React from "react";
import { PrismaClient } from "@prisma/client";
import { LibraryClient } from "@/components/library/LibraryClient";
import type { Metadata } from "next";

const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export const revalidate = 0;

export const metadata: Metadata = {
  title: "My Library Vault | Limitless Looks",
  description: "Access your purchased lookmaxing blueprints, invoices, and secure watermarked PDF downloads."
};

export default async function LibraryPage() {
  const allBlueprints = await prisma.blueprint.findMany({
    orderBy: { createdAt: "asc" }
  });

  return <LibraryClient allBlueprints={allBlueprints} />;
}
