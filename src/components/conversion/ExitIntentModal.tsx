"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Tag, ArrowRight, ShieldCheck, Lock } from "lucide-react";

export function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const shown = sessionStorage.getItem("vault_exit_shown");
    if (shown) {
      setHasShown(true);
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem("vault_exit_shown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md p-8 rounded-3xl glass-panel bg-[#0f1012] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-center overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gold-primary/5 blur-[90px] -mr-32 -mt-32 pointer-events-none" />

          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-2xl bg-gold-primary/15 border border-gold-primary/30 flex items-center justify-center mx-auto mb-5 text-gold-primary shadow-[0_0_20px_rgba(232,200,141,0.2)]">
            <Sparkles className="w-6 h-6" />
          </div>

          <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/5 text-zinc-300 border border-white/8 mb-3">
            Confidential Founder Access
          </span>

          <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide">
            Before You Depart <span className="gold-gradient-text">The Vault...</span>
          </h3>

          <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
            Copy this private founder voucher code (`FOUNDER90`) to claim <span className="text-gold-primary font-bold">90% OFF + Instant Watermarked PDF Delivery</span> across all scientific manuals today.
          </p>

          <div className="my-6 p-4 rounded-2xl bg-[#050505] border border-white/10 flex items-center justify-between gap-3 shadow-inner">
            <div className="flex items-center gap-3 text-left">
              <Tag className="w-5 h-5 text-gold-primary shrink-0" />
              <div>
                <span className="block text-[9px] text-zinc-500 font-mono uppercase tracking-wider">Promotional Code</span>
                <span className="text-base font-mono font-black text-white tracking-widest">FOUNDER90</span>
              </div>
            </div>
            <button
              onClick={() => {
                navigator.clipboard?.writeText("FOUNDER90");
                alert("FOUNDER90 code copied to clipboard!");
                setIsOpen(false);
              }}
              className="px-4 py-2.5 rounded-xl bg-gold-primary text-[#050505] font-black text-xs uppercase tracking-wider hover:bg-gold-light transition-colors shrink-0 shadow-[0_0_15px_rgba(232,200,141,0.2)]"
            >
              Copy Code
            </button>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_25px_rgba(232,200,141,0.25)] hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <span>Claim Founder Discount Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-500 font-mono mt-5 pt-4 border-t border-white/5">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified SSL Checkout</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5 text-zinc-400 font-medium">
              <Lock className="w-3.5 h-3.5 text-gold-primary" />
              <span>Instant PDF Access</span>
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
