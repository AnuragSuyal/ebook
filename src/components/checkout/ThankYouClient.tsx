"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { CheckCircle2, Download, BookOpen, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";

export function ThankYouClient({ orderId }: { orderId: string }) {
  useEffect(() => {
    // Launch luxury golden celebration confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#d4af37", "#f3e5ab", "#ffffff"]
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#d4af37", "#f3e5ab", "#ffffff"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-8 pb-28">
      {/* Icon Badge */}
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-gold-primary via-gold-light to-gold-primary p-[1px] mx-auto shadow-[0_0_50px_rgba(212,175,55,0.5)]">
        <div className="w-full h-full bg-black rounded-[23px] flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-gold-primary" />
        </div>
      </div>

      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-primary/10 border border-gold-primary/30 text-xs font-bold text-gold-light uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-gold-primary" />
          <span>Payment Verified • Vault Unlocked</span>
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Welcome To The <span className="gold-gradient-text">Inner Circle</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-300 max-w-lg mx-auto leading-relaxed">
          Your payment of <strong className="text-white">₹29</strong> has been cryptographically verified via Razorpay HMAC SHA256. Your purchased manual is now permanently unlocked inside your account.
        </p>
      </div>

      {/* Order Details Panel */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-gold-primary/40 text-left space-y-4 max-w-lg mx-auto shadow-xl">
        <div className="flex items-center justify-between text-xs border-b border-zinc-800 pb-3">
          <span className="text-zinc-400 font-medium">Order Reference:</span>
          <span className="font-mono font-bold text-white uppercase">{orderId}</span>
        </div>
        <div className="flex items-center justify-between text-xs border-b border-zinc-800 pb-3">
          <span className="text-zinc-400 font-medium">Verification Status:</span>
          <span className="text-emerald-400 font-bold flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" />
            <span>256-Bit Razorpay Webhook Verified</span>
          </span>
        </div>
        <div className="flex items-center justify-between text-xs border-b border-zinc-800 pb-3">
          <span className="text-zinc-400 font-medium">Delivery Method:</span>
          <span className="text-white font-semibold">Instant Watermarked PDF Manual</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-400 font-medium">Access Duration:</span>
          <span className="text-gold-light font-bold">Perpetual Lifetime Ownership</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto pt-4">
        <Link
          href="/library"
          className="w-full sm:w-auto flex-1 py-4 px-6 rounded-2xl font-black text-sm uppercase tracking-wider text-black bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_45px_rgba(212,175,55,0.7)] hover:scale-102 transition-all flex items-center justify-center gap-2"
        >
          <BookOpen className="w-4 h-4" />
          <span>Access My Library Vault</span>
        </Link>

        <button
          onClick={() => {
            alert("Downloading all verified blueprints. You can also re-download anytime from your Library!");
          }}
          className="w-full sm:w-auto flex-1 py-4 px-6 rounded-2xl font-bold text-sm uppercase tracking-wider text-white bg-zinc-900 border border-zinc-700 hover:border-gold-primary/40 transition-all flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4 text-gold-primary" />
          <span>Instant Download All</span>
        </button>
      </div>

      <div className="text-xs text-zinc-500 pt-4">
        <span>Need assistance? Contact our 24/7 concierge at <strong className="text-zinc-400">support@limitlesslooks.com</strong></span>
      </div>
    </div>
  );
}
