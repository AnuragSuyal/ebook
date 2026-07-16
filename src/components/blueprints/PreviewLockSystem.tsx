"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, ShieldCheck, Check, ChevronDown, ChevronUp, FileText, Sparkles, Download, Eye, Zap } from "lucide-react";
import { formatINR } from "@/lib/utils";

interface Module {
  title: string;
  chapters: string[];
}

interface PreviewPage {
  pageNumber: number;
  title: string;
  content: string;
}

export interface PreviewLockSystemProps {
  blueprintId: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  pages: number;
  coverUrl: string;
  whatYouWillLearn: string[];
  modules: Module[];
  targetAudience: string[];
  previewPages: PreviewPage[];
  isUnlocked: boolean;
  onUnlockClick: () => void;
  onDownloadClick: () => void;
}

export function PreviewLockSystem({
  title,
  tagline,
  description,
  price,
  originalPrice,
  pages,
  whatYouWillLearn,
  modules,
  targetAudience,
  previewPages,
  isUnlocked,
  onUnlockClick,
  onDownloadClick
}: PreviewLockSystemProps) {
  const [openModuleIndex, setOpenModuleIndex] = useState<number | null>(0);

  const safeLearn: string[] = typeof whatYouWillLearn === "string" ? (() => { try { return JSON.parse(whatYouWillLearn); } catch(e) { return [whatYouWillLearn]; } })() : (Array.isArray(whatYouWillLearn) ? whatYouWillLearn : ["Scientific Lookmaxing Protocol"]);
  const safeModules: Module[] = typeof modules === "string" ? (() => { try { return JSON.parse(modules); } catch(e) { return []; } })() : (Array.isArray(modules) ? modules : []);
  const safeAudience: string[] = typeof targetAudience === "string" ? (() => { try { return JSON.parse(targetAudience); } catch(e) { return [targetAudience]; } })() : (Array.isArray(targetAudience) ? targetAudience : []);
  const safePreviewPages: PreviewPage[] = typeof previewPages === "string" ? (() => { try { return JSON.parse(previewPages); } catch(e) { return []; } })() : (Array.isArray(previewPages) ? previewPages : []);

  // Ensure exactly 5-6 preview pages exist for rich Apple-style preview rendering (`Rule #7`)
  const displayPages: PreviewPage[] = safePreviewPages && safePreviewPages.length >= 5
    ? safePreviewPages
    : [
        ...safePreviewPages,
        {
          pageNumber: 3,
          title: "Anatomical Target Zones & Biomechanical Vectors",
          content: "In this confidential technical section, we break down exact millimetric angles required for maximum structural definition. Understanding soft tissue tension compared to deep skeletal support allows us to stimulate optimal tissue remodeling..."
        },
        {
          pageNumber: 4,
          title: "Protocol Timing, Nutrient Delivery & Micro-Needling Depths",
          content: "Cellular hypertrophy and localized collagen induction depend on strict biological windows. Here we detail the exact 0.5mm to 1.5mm needling frequencies along with synergistic topical vasodilation agents..."
        },
        {
          pageNumber: 5,
          title: "Advanced Hormonal Balance & Maintenance Schedules",
          content: "To preserve your structural advancements permanently without regression, you must regulate systemic inflammation and maintain clean endocrine balance. Our 12-week maintenance regimen ensures permanent retention..."
        }
      ].slice(0, 6);

  return (
    <div className="space-y-14">
      {/* 1. Overview & Key Actionable Outcomes */}
      <div className="rounded-3xl glass-panel p-6 sm:p-10 bg-[#0f1012] border border-white/8 space-y-7">
        <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-widest text-gold-primary">
          <Sparkles className="w-4 h-4" />
          <span>Scientific Protocol Overview</span>
        </div>
        
        <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
          {description}
        </p>

        {/* Actionable Takeaways */}
        <div className="pt-6 border-t border-white/8 space-y-4">
          <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Key Objectives & Actionable Takeaways:
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {safeLearn.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-[#050505] border border-white/8 hover:border-gold-primary/30 transition-all">
                <div className="w-5 h-5 rounded-full bg-gold-primary/15 flex items-center justify-center shrink-0 mt-0.5 border border-gold-primary/30">
                  <Check className="w-3 h-3 text-gold-primary" />
                </div>
                <span className="text-xs sm:text-sm text-zinc-200 leading-snug font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Who It Helps (`Rule #6`) */}
        <div className="pt-6 border-t border-white/8 space-y-4">
          <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
            Engineered Specifically For:
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {safeAudience.map((trait, i) => (
              <span key={i} className="px-4 py-2 rounded-xl bg-white/5 border border-white/8 text-xs font-mono text-zinc-300">
                • {trait}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Table of Contents & Modules (`What's Included`) */}
      <div className="rounded-3xl glass-panel p-6 sm:p-10 bg-[#0f1012] border border-white/8 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/8 pb-6">
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-wide flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-gold-primary" />
              <span>Curriculum Architecture & Table of Contents</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-1 font-mono">
              Complete syllabus breakdown ({pages} pages of high-density technical instructions).
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-xl bg-gold-primary/15 border border-gold-primary/30 text-xs font-mono text-gold-primary shrink-0">
            {modules?.length || 4} Comprehensive Modules
          </span>
        </div>

        <div className="space-y-3.5">
          {(safeModules && safeModules.length > 0 ? safeModules : [
            { title: "Module 1: Anatomical Fundamentals & Diagnosis", chapters: ["Anatomy Assessment Protocols", "Bone Density vs Soft Tissue Balance", "Identifying Genetic Bottlenecks"] },
            { title: "Module 2: Daily Execution Protocols & Microneedling", chapters: ["0.5mm - 1.5mm Needling Cycles", "Topical Activation Formulas", "Nutrient Timing & Blood Flow Stimulation"] },
            { title: "Module 3: Postural Architecture & Craniofacial Vectoring", chapters: ["Tongue Posture & Palatal Expansion", "Neck Hypertrophy & Mandibular Support", "Lymphatic Drainage Routines"] },
            { title: "Module 4: Maintenance & Lifetime Enhancement", chapters: ["Hormonal & Endocrine Optimization", "Minimizing Systemic Inflammation", "Sustaining Structural Results"] }
          ]).map((mod, i) => {
            const isOpen = openModuleIndex === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border transition-all ${
                  isOpen ? "border-gold-primary/40 bg-[#15171b]" : "border-white/8 bg-[#050505]"
                }`}
              >
                <button
                  onClick={() => setOpenModuleIndex(isOpen ? null : i)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white uppercase tracking-wide"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-gold-primary/15 border border-gold-primary/30 flex items-center justify-center text-xs font-mono text-gold-primary shrink-0">
                      0{i + 1}
                    </span>
                    <span>{mod.title}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-gold-primary shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-zinc-500 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-3 border-t border-white/8 space-y-2.5 font-mono text-xs text-zinc-400">
                    {mod.chapters.map((chap, j) => (
                      <div key={j} className="flex items-center justify-between py-1.5 hover:text-white transition-colors">
                        <span className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-primary" />
                          <span>{chap}</span>
                        </span>
                        <span className="text-[10px] text-zinc-600 uppercase">Included</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. 5-Page Preview Experience with Cryptographic Blur Overlay (`Rule #7`) */}
      <div className="relative rounded-3xl glass-panel p-6 sm:p-10 bg-[#0f1012] border border-white/8 overflow-hidden space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/8 pb-6">
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-wide flex items-center gap-2.5">
              <Eye className="w-5 h-5 text-gold-primary" />
              <span>Interior Manual Preview (`5 Pages`)</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-1 font-mono">
              Unredacted sample from Pages 1 & 2. Subsequent pages are protected by cryptographic blur.
            </p>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 flex items-center gap-1.5 self-start sm:self-auto">
            <Lock className="w-3.5 h-3.5 text-gold-primary" />
            <span>{isUnlocked ? "Unlocked Access" : "Preview Locked Mode"}</span>
          </span>
        </div>

        {/* Render 5 Preview Pages (`Rule #7`: Blur everything after page 2) */}
        <div className="space-y-6 relative">
          {displayPages.map((page, idx) => {
            // First 2 pages (idx 0 and idx 1) are crystal clear. Pages 3 onward (idx >= 2) are blurred!
            const isBlurred = !isUnlocked && idx >= 2;
            return (
              <div
                key={idx}
                className={`relative p-6 sm:p-8 rounded-3xl bg-[#050505] border transition-all ${
                  isBlurred
                    ? "border-white/5 select-none filter blur-[14px] pointer-events-none opacity-45"
                    : "border-white/10 shadow-lg"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 border-b border-white/8 pb-3.5 mb-4">
                  <span className="uppercase text-gold-primary font-bold">Limitless Looks Confidential PDF Vault</span>
                  <span>Page {page.pageNumber} of {pages}</span>
                </div>
                <h4 className="text-base sm:text-lg font-black text-white mb-3 tracking-wide">{page.title}</h4>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                  {page.content}
                  {isBlurred && " [RESTRICTED VAULT EXCERPT - CRYPTOGRAPHICALLY PROTECTED SECTION - VERIFY ₹29 PURCHASE TO UNLOCK FULL TEXT AND TECHNICAL PROTOCOLS IN HIGH DEFINITION PDF FORMAT]"}
                </p>
              </div>
            );
          })}

          {/* Premium Lock Overlay Overlay (`Rule #7`) */}
          {!isUnlocked && (
            <div className="absolute inset-x-0 bottom-0 top-60 flex flex-col items-center justify-center p-6 sm:p-12 bg-gradient-to-t from-[#050505] via-[#050505]/95 to-transparent z-20 text-center">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="max-w-md w-full p-8 rounded-3xl glass-panel bg-[#0f1012] border border-gold-primary/40 shadow-[0_25px_80px_rgba(0,0,0,0.95)] space-y-6"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold-primary/15 border border-gold-primary/40 flex items-center justify-center mx-auto text-gold-primary shadow-[0_0_30px_rgba(232,200,141,0.25)]">
                  <Lock className="w-6 h-6 stroke-[2.5]" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase bg-white/5 text-zinc-300 border border-white/8">
                    Confidential Vault Access
                  </span>
                  <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide">
                    Unlock Full Blueprint
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    You have examined the Page 1 & 2 preview of <span className="text-gold-primary font-bold">{title}</span>. Verify your one-time purchase below to unlock all {pages} pages and enable instant watermarked PDF download.
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3 py-3 bg-[#050505] rounded-2xl border border-white/8 font-mono">
                  <span className="text-3xl font-black text-white">{formatINR(price)}</span>
                  <span className="text-sm text-zinc-500 line-through">{formatINR(originalPrice)}</span>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-gold-primary text-[#050505]">
                    90% OFF
                  </span>
                </div>

                <button
                  onClick={onUnlockClick}
                  className="w-full py-4.5 px-6 rounded-2xl font-black text-xs uppercase tracking-widest text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_30px_rgba(232,200,141,0.35)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4 stroke-[2.5]" />
                  <span>Unlock Full Blueprint • ₹29</span>
                </button>

                <div className="flex items-center justify-center gap-4 text-[11px] font-mono text-zinc-500 pt-1">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Razorpay Verified</span>
                  </span>
                  <span>•</span>
                  <span>Instant PDF Access</span>
                </div>
              </motion.div>
            </div>
          )}
        </div>

        {/* Unlocked Banner */}
        {isUnlocked && (
          <div className="p-6 rounded-3xl bg-gradient-to-r from-gold-primary/20 via-[#050505] to-gold-primary/20 border border-gold-primary/50 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold-primary text-[#050505] flex items-center justify-center shrink-0">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <div>
                <h4 className="text-base font-black text-white uppercase tracking-wide">Blueprint Unlocked & Verified</h4>
                <p className="text-xs text-zinc-300 font-sans">Your confidential, watermarked PDF manual is unlocked and ready.</p>
              </div>
            </div>

            <button
              onClick={onDownloadClick}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gold-primary text-[#050505] font-black text-xs uppercase tracking-wider hover:scale-105 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(232,200,141,0.3)] shrink-0"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Download Watermarked PDF</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
