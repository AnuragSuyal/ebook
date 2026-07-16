import React from "react";
import { ThankYouClient } from "@/components/checkout/ThankYouClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Verified | Limitless Looks Vault Access",
  description: "Your order confirmation and secure instant digital delivery."
};

export default async function ThankYouPage({ params }: { params: Promise<{ orderId: string }> }) {
  const resolvedParams = await params;
  return <ThankYouClient orderId={resolvedParams.orderId} />;
}
