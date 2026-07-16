"use client";

import React, { useState } from "react";
import { BlueprintCard } from "@/components/blueprints/BlueprintCard";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Star, Award, ChevronDown, CheckCircle2, Lock, ArrowRight, Zap, Play, BookOpen } from "lucide-react";

interface HomeContentProps {
  blueprints: any[];
  reviews: any[];
  cms: {
    heroHeadline: string;
    heroSubtitle: string;
    ctaPrimaryText: string;
    ctaSecondaryText: string;
    bannerText: string;
  };
}

export function HomeContent({ blueprints, reviews, cms }: HomeContentProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [checkoutBlueprint, setCheckoutBlueprint] = useState<any | null>(null);

  const categories = ["All", "Facial Architecture", "Body & Stature", "Skin & Radiance"];

  const filteredBlueprints = blueprints.filter((bp) => {
    if (selectedCategory === "All") return true;
    if (selectedCategory === "Facial Architecture") {
      return bp.slug.includes("jawline") || bp.slug.includes("hunter-eyes") || bp.slug.includes("model-face");
    }
    if (selectedCategory === "Body & Stature") {
      return bp.slug.includes("height") || bp.slug.includes("hair");
    }
    if (selectedCategory === "Skin & Radiance") {
      return bp.slug.includes("pale-skin") || bp.slug.includes("model-face");
    }
    return true;
  });

  const faqsList = [
    {
      q: "Why are these blueprints ₹29 instead of ₹299 right now?",
      a: "This is our restricted Founder's Launch Offer to gather verified transformations across Instagram Reels and TikTok before our commercial pricing rollout at ₹299 per manual. Once our review threshold is reached, introductory pricing closes."
    },
    {
      q: "How exactly do I receive my PDF after payment?",
      a: "Delivery is 100% instant via Razorpay Checkout verification. Within seconds of completing your ₹29 payment, your personal vault library unlocks and you can securely download or read your watermarked PDF manual."
    },
    {
      q: "What makes these blueprints different from standard YouTube videos?",
      a: "Limitless Looks manuals are dense, scientifically organized protocols containing millimetric anatomical targets, microneedling depths, nutritional cycles, and biomechanical exercises designed by specialist researchers."
    },
    {
      q: "Is there any recurring subscription or hidden charge?",
      a: "Zero recurring charges. Your ₹29 payment is a one-time transaction granting you lifetime ownership, free future PDF revision updates, and permanent access inside your customer library."
    },
    {
      q: "How does the watermarked PDF security protect my purchase?",
      a: "Each downloaded PDF is dynamically generated on our servers using `pdf-lib` and stamped with your verified email and unique transaction signature to verify ownership and prevent unauthorized redistribution."
    }
  ];

  return (
    <div className="space-y-28 pb-24">
      {/* 1. Top Urgency Ribbon (Clean Founder Launch Banner) */}
      <div className="bg-gradient-to-r from-[#15171b] via-[#202329] to-[#15171b] border-b border-white/8 text-zinc-300 py-3 px-4 text-center text-xs font-mono tracking-widest uppercase relative z-20">
        <span className="flex items-center justify-center gap-2.5 flex-wrap">
          <Zap className="w-3.5 h-3.5 text-gold-primary shrink-0 animate-pulse" />
          <span className="text-white font-bold">{cms.bannerText || "CONFIDENTIAL FOUNDER LAUNCH: ALL SCIENTIFIC MANUALS NOW ₹29 (REGULAR ₹299)"}</span>
          <span className="text-gold-primary underline font-sans font-black">Instant PDF Unlock</span>
        </span>
      </div>

      {/* 2. Apple x Linear Luxury Hero Section */}
      <section className="relative pt-10 sm:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-9">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-gold-primary/8 rounded-full blur-[160px] pointer-events-none -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-white/10 text-xs font-mono uppercase tracking-widest text-gold-primary shadow-[0_0_40px_rgba(232,200,141,0.15)]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Exclusive Silicon Valley Digital Vault</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[1.04] max-w-5xl mx-auto"
        >
          {cms.heroHeadline || "Become The Best Looking Version Of Yourself."}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-normal"
        >
          {cms.heroSubtitle ||
            "Scientifically organized premium blueprints helping thousands optimize appearance, confidence and self-development."}
        </motion.p>

        {/* Primary & Secondary Hero Buttons (Rule #4) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <a
            href="#blueprints"
            className="w-full sm:w-auto px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_40px_rgba(232,200,141,0.35)] hover:scale-105 transition-all flex items-center justify-center gap-2.5"
          >
            <Lock className="w-4 h-4 stroke-[2.5]" />
            <span>{cms.ctaPrimaryText || "Explore Blueprints"}</span>
          </a>

          <a
            href="#blueprints"
            className="w-full sm:w-auto px-10 py-5 rounded-2xl font-bold text-xs uppercase tracking-widest text-white glass-panel hover:border-gold-primary/60 transition-all flex items-center justify-center gap-2.5"
          >
            <span>{cms.ctaSecondaryText || "See Inside"}</span>
            <ArrowRight className="w-4 h-4 text-gold-primary" />
          </a>
        </motion.div>

        {/* Authentic Trust Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="pt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-16 text-xs font-mono text-zinc-400 border-t border-white/8 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>256-Bit SSL Verified Checkout</span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex text-gold-primary">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-3.5 h-3.5 fill-gold-primary" />
              ))}
            </div>
            <span className="text-white font-sans font-bold">4.98/5.0</span>
            <span>Verified Social Proof</span>
          </div>

          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-gold-primary" />
            <span>Instant PDF Vault Delivery</span>
          </div>
        </motion.div>
      </section>

      {/* 3. The Blueprints Collection Grid (`#blueprints`) */}
      <section id="blueprints" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-gold-primary">
              Restricted Vault Catalog
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mt-1">
              Scientific <span className="gold-gradient-text">Lookmaxing Manuals</span>
            </h2>
            <p className="text-sm text-zinc-400 max-w-xl mt-2">
              Select any collectible manual to inspect preview pages or unlock instant lifetime access at founder pricing (`₹29`).
            </p>
          </div>

          {/* Categories Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? "bg-gold-primary text-[#050505] shadow-[0_0_20px_rgba(232,200,141,0.3)]"
                    : "glass-panel text-zinc-400 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Apple x Linear Collectible Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlueprints.map((bp) => (
            <BlueprintCard
              key={bp.id}
              id={bp.id}
              slug={bp.slug}
              title={bp.title}
              tagline={bp.tagline}
              description={bp.description}
              price={bp.price}
              originalPrice={bp.originalPrice}
              pages={bp.pages}
              coverUrl={bp.coverUrl}
              whatYouWillLearn={bp.whatYouWillLearn}
              onUnlockClick={() => setCheckoutBlueprint(bp)}
            />
          ))}
        </div>

        {filteredBlueprints.length === 0 && (
          <div className="p-16 rounded-3xl glass-panel text-center space-y-3">
            <p className="text-zinc-400 font-mono text-sm uppercase">No blueprints found in this category.</p>
            <button
              onClick={() => setSelectedCategory("All")}
              className="text-gold-primary font-bold text-xs uppercase underline tracking-wider"
            >
              Show All Vault Blueprints
            </button>
          </div>
        )}
      </section>

      {/* 4. Why The Vault? Apple-Style Intentional Architecture Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-primary">
            Engineering Excellence
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Designed For <span className="gold-gradient-text">Absolute Precision</span>
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Why high-performers, creators, and professionals rely on Limitless Looks instead of scattered forum advice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl glass-panel border border-white/8 space-y-4 hover:border-gold-primary/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-primary">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white uppercase tracking-wide">Structured Anatomy</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Every manual breaks down facial angles, bone density preservation, and soft tissue harmony with clear step-by-step biological protocols.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel border border-white/8 space-y-4 hover:border-gold-primary/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-primary">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white uppercase tracking-wide">Automated Vault Delivery</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Zero manual waiting. Our Razorpay webhooks verify your signature in real time and stamp your confidential PDF with a permanent ownership hash.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel border border-white/8 space-y-4 hover:border-gold-primary/40 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-primary">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-white uppercase tracking-wide">Lifetime Ownership</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Pay once (`₹29`) and own the blueprint forever. Access updated editions and digital revisions directly inside your secure personal library.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Verified Customer Transformations & Reviews */}
      <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
            Real Transformations
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            Verified Vault <span className="gold-gradient-text">Members</span>
          </h2>
          <p className="text-sm text-zinc-400">
            Read direct feedback from high-achievers who executed our scientific protocols.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-3xl glass-panel border border-white/8 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-gold-primary">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-primary" />
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" /> Verified Buyer
                  </span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed italic">
                  "{rev.content}"
                </p>
              </div>

              <div className="pt-3 border-t border-white/8 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-white">{rev.author}</h4>
                  <p className="text-[10px] text-zinc-500 font-mono">{rev.role || "Member"}</p>
                </div>
                <span className="text-[10px] font-mono text-gold-primary px-2 py-1 rounded bg-gold-primary/10 border border-gold-primary/20">
                  {rev.blueprintSlug?.replace("-blueprint", "") || "Vault Blueprint"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Frequently Asked Questions (`#faq`) */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-primary">
            Clarity & Transparency
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            Frequently Asked <span className="gold-gradient-text">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqsList.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl glass-panel transition-all border ${
                  isOpen ? "border-gold-primary/40 bg-[#15171b]" : "border-white/8"
                }`}
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white uppercase tracking-wide"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gold-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="px-5 pb-5 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/8 pt-4"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Bottom Founder CTA Card */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 sm:p-14 rounded-3xl glass-panel bg-gradient-to-b from-[#0f1012] to-[#15171b] border border-gold-primary/30 text-center space-y-6 relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-40 bg-gold-primary/10 blur-[120px] pointer-events-none" />

          <span className="inline-block px-4 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-gold-primary/15 text-gold-primary border border-gold-primary/30">
            ⚡ Founder Launch Window Closing Soon
          </span>

          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight max-w-2xl mx-auto">
            Ready To Unlock Your <span className="gold-gradient-text">Full Potential?</span>
          </h2>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Gain instant lifetime ownership of any scientific lookmaxing manual today for only `₹29` and access your watermarked PDF in seconds.
          </p>

          <div className="pt-2">
            <a
              href="#blueprints"
              className="inline-flex items-center gap-2.5 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_35px_rgba(232,200,141,0.4)] hover:scale-105 transition-all"
            >
              <Lock className="w-4 h-4 stroke-[2.5]" />
              <span>Explore All Vault Blueprints</span>
            </a>
          </div>
        </div>
      </section>

      {/* Checkout Modal Triggered from Cards */}
      {checkoutBlueprint && (
        <CheckoutModal
          isOpen={!!checkoutBlueprint}
          onClose={() => setCheckoutBlueprint(null)}
          blueprint={checkoutBlueprint}
        />
      )}
    </div>
  );
}
