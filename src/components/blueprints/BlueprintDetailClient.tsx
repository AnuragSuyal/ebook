"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { PreviewLockSystem } from "./PreviewLockSystem";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { ArrowLeft, Shield, Sparkles, CheckCircle2, Lock, Download, Award, Zap, FileText } from "lucide-react";
import { formatINR } from "@/lib/utils";

interface BlueprintDetailClientProps {
  blueprint: any;
  modules: any[];
  whatYouWillLearn: string[];
  targetAudience: string[];
  faqs: any[];
  previewPages: any[];
}

export function BlueprintDetailClient({
  blueprint,
  modules,
  whatYouWillLearn,
  targetAudience,
  previewPages
}: BlueprintDetailClientProps) {
  const { user, unlockedBlueprintIds } = useAuth();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const safeModules: any[] = typeof modules === "string" ? (() => { try { return JSON.parse(modules); } catch(e) { return []; } })() : (Array.isArray(modules) ? modules : []);
  const safeLearn: string[] = typeof whatYouWillLearn === "string" ? (() => { try { return JSON.parse(whatYouWillLearn); } catch(e) { return [whatYouWillLearn]; } })() : (Array.isArray(whatYouWillLearn) ? whatYouWillLearn : ["Complete Lookmaxing Protocol"]);
  const safeAudience: string[] = typeof targetAudience === "string" ? (() => { try { return JSON.parse(targetAudience); } catch(e) { return [targetAudience]; } })() : (Array.isArray(targetAudience) ? targetAudience : []);
  const safePreview: any[] = typeof previewPages === "string" ? (() => { try { return JSON.parse(previewPages); } catch(e) { return []; } })() : (Array.isArray(previewPages) ? previewPages : []);

  const isUnlocked = unlockedBlueprintIds.includes(blueprint.id);

  const handleDownloadClick = async () => {
    try {
      const res = await fetch(`/api/blueprints/download?blueprintId=${blueprint.id}&slug=${blueprint.slug}&email=${user?.email || ""}&userId=${user?.id || ""}`);
      if (res.status === 403) {
        const data = await res.json().catch(() => ({ error: "403 Forbidden: Access denied." }));
        alert(`🔒 Restricted Access: ${data.error || "You must purchase this blueprint before downloading."}`);
        return;
      }
      if (!res.ok) {
        const errData = await res.json().catch(() => ({ error: "Failed to generate secure watermarked PDF." }));
        throw new Error(errData.error || "Could not deliver watermarked PDF.");
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${blueprint.slug}-Limitless-Looks-Vault.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error("Download pipeline error:", err);
      alert(`⚠️ Secure Download Error: ${err.message || "Unable to deliver PDF at this moment. Please verify your purchase or contact vault support."}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14 pb-36">
      {/* Back to Vault & Status Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/#blueprints"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 hover:text-gold-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Vault Collection</span>
        </Link>

        {isUnlocked && (
          <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>Full Access Unlocked inside Vault</span>
          </span>
        )}
      </div>

      {/* Product Hero Header (`Apple x Linear` Architectural Style) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Collectible Cover Visual Showcase (`Sticky on desktop`) */}
        <div className="lg:col-span-5 relative group sticky top-28">
          <div className="absolute inset-0 bg-gold-primary/15 rounded-3xl blur-[80px] opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="relative rounded-3xl overflow-hidden glass-panel bg-[#0f1012] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.95)] aspect-[3/4] p-8 flex flex-col justify-between items-center">
            <div className="w-56 sm:w-64 h-80 rounded-2xl overflow-hidden border border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1">
              <img
                src={blueprint.coverUrl}
                alt={blueprint.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full flex items-center justify-between gap-2 pt-6 border-t border-white/8 text-[11px] font-mono text-zinc-300">
              <span className="flex items-center gap-1.5 bg-[#050505] px-3 py-1.5 rounded-xl border border-white/8">
                <FileText className="w-3.5 h-3.5 text-gold-primary" />
                <span>{blueprint.pages} Pages Comprehensive Manual</span>
              </span>
              <span className="bg-gold-primary/15 text-gold-primary font-bold px-3 py-1.5 rounded-xl border border-gold-primary/30 uppercase">
                Instant PDF
              </span>
            </div>
          </div>
        </div>

        {/* Right Details & Value Justification */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold text-gold-primary uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Restricted Scientific Manual • {blueprint.tagline}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight leading-[1.05]">
              {blueprint.title}
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans pt-1">
              {blueprint.description}
            </p>
          </div>

          {/* Price & Action Card (`Rule #6` Luxury Price Card) */}
          <div className="p-7 sm:p-8 rounded-3xl glass-panel bg-[#0f1012] border border-white/10 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/8">
              <div>
                <span className="text-[11px] text-zinc-400 font-mono font-bold uppercase block tracking-widest">
                  Restricted Founder Launch Window
                </span>
                <div className="flex items-baseline gap-3 mt-1 font-mono">
                  <span className="text-4xl sm:text-5xl font-black text-white">{formatINR(blueprint.price)}</span>
                  <span className="text-lg text-zinc-500 line-through font-semibold">{formatINR(blueprint.originalPrice)}</span>
                  <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-gold-primary text-[#050505]">
                    90% OFF
                  </span>
                </div>
              </div>
              <div className="text-left sm:text-right font-mono text-xs space-y-1">
                <span className="text-emerald-400 font-bold flex sm:justify-end items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 fill-emerald-400" />
                  <span>Instant PDF Delivery</span>
                </span>
                <span className="text-zinc-400 block text-[11px]">Lifetime Access & Free Revisions</span>
              </div>
            </div>

            {!isUnlocked ? (
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="w-full py-5 rounded-2xl font-black text-sm sm:text-base uppercase tracking-widest text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_35px_rgba(232,200,141,0.35)] hover:scale-102 active:scale-98 transition-all flex items-center justify-center gap-2.5"
              >
                <Lock className="w-4 h-4 stroke-[2.5]" />
                <span>Unlock Blueprint Manual ({formatINR(blueprint.price)})</span>
              </button>
            ) : (
              <button
                onClick={handleDownloadClick}
                className="w-full py-5 rounded-2xl font-black text-sm sm:text-base uppercase tracking-widest text-[#050505] bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_35px_rgba(52,211,153,0.35)] transition-all flex items-center justify-center gap-2.5"
              >
                <Download className="w-5 h-5 stroke-[2.5]" />
                <span>Download Watermarked PDF</span>
              </button>
            )}

            <div className="grid grid-cols-3 gap-3 text-center text-[11px] text-zinc-400 font-mono pt-1">
              <div className="p-3 rounded-2xl bg-[#050505] border border-white/8">
                <span className="block text-white font-bold">Encrypted PDF</span>
                <span>All Devices</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#050505] border border-white/8">
                <span className="block text-white font-bold">Verified Score</span>
                <span>4.98/5 Rating</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#050505] border border-white/8">
                <span className="block text-white font-bold">Anti-Piracy</span>
                <span>Watermarked</span>
              </div>
            </div>
          </div>

          {/* Guarantee Section */}
          <div className="p-6 rounded-3xl bg-[#050505] border border-white/8 flex items-center gap-4 text-xs font-sans">
            <div className="w-11 h-11 rounded-2xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white uppercase tracking-wide">100% Verified Quality Guarantee</h4>
              <p className="text-zinc-400 mt-0.5 leading-relaxed">
                If our scientific lookmaxing protocols don't deliver structural and aesthetic clarity above generic advice, our team will provide direct assistance or honor our vault guarantee policy.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Lock System Accordion & 5 Sample Pages */}
      <PreviewLockSystem
        blueprintId={blueprint.id}
        slug={blueprint.slug}
        title={blueprint.title}
        tagline={blueprint.tagline}
        description={blueprint.description}
        price={blueprint.price}
        originalPrice={blueprint.originalPrice}
        pages={blueprint.pages}
        coverUrl={blueprint.coverUrl}
        whatYouWillLearn={safeLearn}
        modules={safeModules}
        targetAudience={safeAudience}
        previewPages={safePreview}
        isUnlocked={isUnlocked}
        onUnlockClick={() => setIsCheckoutOpen(true)}
        onDownloadClick={handleDownloadClick}
      />

      {/* Sticky Bottom Purchase Bar (`Rule #6` Sticky purchase card while scrolling) */}
      {!isUnlocked && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-xl px-4 pointer-events-none">
          <div className="p-3.5 sm:p-4 rounded-3xl glass-panel bg-[#0f1012]/95 border border-gold-primary/40 shadow-[0_20px_60px_rgba(0,0,0,0.95)] flex items-center justify-between gap-4 pointer-events-auto">
            <div className="min-w-0">
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-gold-primary block truncate">
                {blueprint.title}
              </span>
              <div className="flex items-baseline gap-2 font-mono">
                <span className="text-lg font-black text-white">{formatINR(blueprint.price)}</span>
                <span className="text-xs text-zinc-500 line-through">{formatINR(blueprint.originalPrice)}</span>
              </div>
            </div>

            <button
              onClick={() => setIsCheckoutOpen(true)}
              className="px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_25px_rgba(232,200,141,0.35)] hover:scale-105 active:scale-95 transition-all shrink-0 flex items-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Unlock Now</span>
            </button>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        blueprint={blueprint}
      />
    </div>
  );
}
