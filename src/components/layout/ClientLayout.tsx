"use client";

import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { AuthModal } from "@/components/auth/AuthModal";
import { ExitIntentModal } from "@/components/conversion/ExitIntentModal";
import { SocialProofFeed } from "@/components/conversion/SocialProofFeed";
import { LuxuryParticleBackground } from "@/components/ui/LuxuryParticleBackground";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <LuxuryParticleBackground />
      <div className="relative min-h-screen flex flex-col z-10">
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <AuthModal />
        <ExitIntentModal />
        <SocialProofFeed />
      </div>
    </AuthProvider>
  );
}
