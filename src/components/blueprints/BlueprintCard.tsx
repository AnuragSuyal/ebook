"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles, Lock, ArrowRight, Zap, FileText, ShieldCheck, Download } from "lucide-react";
import { formatINR } from "@/lib/utils";

export interface BlueprintCardProps {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  pages: number;
  coverUrl: string;
  whatYouWillLearn: string[];
  onUnlockClick?: () => void;
}

export function BlueprintCard({
  slug,
  title,
  tagline,
  price,
  originalPrice,
  pages,
  coverUrl,
  whatYouWillLearn,
  onUnlockClick
}: BlueprintCardProps) {
  const parsedLearnItems: string[] = typeof whatYouWillLearn === "string"
    ? (() => { try { return JSON.parse(whatYouWillLearn); } catch (e) { return [whatYouWillLearn]; } })()
    : (Array.isArray(whatYouWillLearn) ? whatYouWillLearn : ["Scientific Lookmaxing Protocol"]);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-3xl glass-panel bg-[#0f1012] border border-white/8 hover:border-gold-primary/40 overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-300"
    >
      {/* Top Founder Discount Ribbon */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050505]/90 backdrop-blur-md border border-white/10 text-gold-primary text-[10px] font-mono font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(232,200,141,0.2)]">
        <Zap className="w-3 h-3 text-gold-primary fill-gold-primary animate-pulse" />
        <span>Founder Pricing • ₹29</span>
      </div>

      {/* Collectible Geometric Book Cover Visual (`Apple x Aesop` Style) */}
      <Link href={`/blueprints/${slug}`} className="relative block h-72 overflow-hidden bg-gradient-to-b from-[#15171b] via-[#0f1012] to-[#050505] p-6 flex items-center justify-center">
        <div className="absolute inset-0 bg-gold-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl z-0" />
        
        {/* Geometric Book Mockup Container */}
        <div className="relative z-10 w-44 sm:w-48 h-56 rounded-xl overflow-hidden border border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.9)] group-hover:scale-105 group-hover:rotate-1 transition-all duration-500 bg-[#050505] flex flex-col justify-between">
          <img
            src={coverUrl}
            alt={title}
            className="w-full h-full object-cover object-center filter brightness-95 group-hover:brightness-105 transition-all"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-2 left-2 right-2 text-center">
            <span className="text-[8px] font-mono tracking-widest uppercase text-gold-primary bg-black/80 px-2 py-0.5 rounded border border-gold-primary/30 block truncate">
              {pages} Pages • Watermarked PDF
            </span>
          </div>
        </div>

        {/* Floating Badges (`Rule #5` Required Attributes) */}
        <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between gap-2 text-[10px] font-mono text-zinc-300">
          <span className="flex items-center gap-1 bg-[#050505]/90 px-2.5 py-1 rounded-lg border border-white/8">
            <FileText className="w-3 h-3 text-gold-primary" />
            <span>{pages} Pages</span>
          </span>
          <span className="flex items-center gap-1 bg-gold-primary/15 text-gold-primary font-bold px-2.5 py-1 rounded-lg border border-gold-primary/30">
            <Download className="w-3 h-3" />
            <span>Instant PDF</span>
          </span>
        </div>
      </Link>

      {/* Card Body & Intentional Content Layout */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-3">
          <div>
            <Link href={`/blueprints/${slug}`}>
              <h3 className="text-xl font-black text-white group-hover:text-gold-primary transition-colors uppercase tracking-wide leading-tight">
                {title}
              </h3>
            </Link>
            <p className="text-xs font-mono text-zinc-400 mt-1 tracking-wider uppercase line-clamp-1">
              {tagline}
            </p>
          </div>

          {/* Key Value Checklist */}
          <div className="space-y-2 pt-3 border-t border-white/8">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gold-primary block mb-1">
              Protocol Objectives:
            </span>
            {parsedLearnItems.slice(0, 3).map((item, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                <div className="w-4 h-4 rounded-full bg-gold-primary/15 flex items-center justify-center shrink-0 mt-0.5 border border-gold-primary/30">
                  <Check className="w-2.5 h-2.5 text-gold-primary" />
                </div>
                <span className="line-clamp-1 group-hover:text-white transition-colors">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card Footer: Pricing, Badges & Action */}
        <div className="pt-5 border-t border-white/8 space-y-4">
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Lifetime Access</span>
            </span>
            <span className="text-zinc-300 font-bold">One-time Payment</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white font-mono">{formatINR(price)}</span>
                <span className="text-xs text-zinc-500 line-through font-mono">{formatINR(originalPrice)}</span>
              </div>
              <span className="text-[9px] text-zinc-500 font-mono uppercase">Lifetime Ownership</span>
            </div>

            {onUnlockClick ? (
              <button
                onClick={onUnlockClick}
                className="flex-1 max-w-[160px] py-3 px-4 rounded-2xl font-black text-xs uppercase tracking-wider text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_20px_rgba(232,200,141,0.25)] hover:scale-105 transition-all flex items-center justify-center gap-2 shrink-0"
              >
                <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Unlock • ₹29</span>
              </button>
            ) : (
              <Link
                href={`/blueprints/${slug}`}
                className="flex-1 max-w-[160px] py-3 px-4 rounded-2xl font-black text-xs uppercase tracking-wider text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_20px_rgba(232,200,141,0.25)] hover:scale-105 transition-all flex items-center justify-center gap-2 shrink-0"
              >
                <span>Inspect</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
