"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Award, Zap, CheckCircle2, ArrowRight, Crown } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-[#050505] border-t border-white/8 pt-16 pb-14 overflow-hidden text-zinc-400">
      {/* Background Subtle Golden Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-40 bg-gold-primary/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Trust Badges Bar (Rule #11 Trust Building) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-white/8">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">SSL Secure Checkout</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">256-Bit Bank-Grade Encryption</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Instant Delivery</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">Automated PDF Vault Access</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Encrypted Purchase</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">Razorpay Webhook Verification</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl glass-panel border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Money Back Policy</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">100% Verified Quality Guarantee</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/8">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-gold-primary via-gold-light to-gold-dark p-[1px]">
                <div className="w-full h-full bg-[#050505] rounded-[15px] flex items-center justify-center">
                  <Crown className="w-4 h-4 text-gold-primary" />
                </div>
              </div>
              <span className="text-lg font-black tracking-widest text-white uppercase flex items-center gap-1.5">
                Limitless <span className="gold-gradient-text">Looks</span>
              </span>
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Scientifically organized premium blueprints engineered to maximize your appearance, confidence, and personal command. This is a restricted digital vault.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-[#0f1012] border border-white/8 flex items-center justify-center text-zinc-400 hover:text-gold-primary hover:border-gold-primary/40 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-[#0f1012] border border-white/8 flex items-center justify-center text-zinc-400 hover:text-gold-primary hover:border-gold-primary/40 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-[#0f1012] border border-white/8 flex items-center justify-center text-zinc-400 hover:text-gold-primary hover:border-gold-primary/40 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">Scientific Manuals</h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/blueprints/jawline-maxxing-blueprint" className="hover:text-gold-primary transition-colors">
                  Jawline Maxxing Blueprint
                </Link>
              </li>
              <li>
                <Link href="/blueprints/hunter-eyes-blueprint" className="hover:text-gold-primary transition-colors">
                  Hunter Eyes Mastery
                </Link>
              </li>
              <li>
                <Link href="/blueprints/model-face-blueprint" className="hover:text-gold-primary transition-colors">
                  Model Face Architecture
                </Link>
              </li>
              <li>
                <Link href="/blueprints/height-maximization-blueprint" className="hover:text-gold-primary transition-colors">
                  Height Decompression Protocol
                </Link>
              </li>
              <li>
                <Link href="/blueprints/hair-maxxing-blueprint" className="hover:text-gold-primary transition-colors">
                  Hair Maxxing & Follicle Rescue
                </Link>
              </li>
              <li>
                <Link href="/blueprints/pale-skin-blueprint" className="hover:text-gold-primary transition-colors">
                  Pale Glass Skin Protocol
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Support Links (Rule #11) */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">Trust & Policies</h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/library" className="hover:text-gold-primary transition-colors">
                  Customer Vault Library
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-gold-primary transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-gold-primary transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-gold-primary transition-colors">
                  Privacy Policy & Terms
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-gold-primary transition-colors">
                  Refund & Money Back Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold text-white uppercase tracking-widest">Inner Circle Dispatch</h5>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Receive confidential updates on new genetic optimization research and exclusive founder pricing drops.
            </p>
            {subscribed ? (
              <div className="p-3 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 text-gold-primary text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Dispatch confirmed. Welcome to the vault.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 pt-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="VIP email address..."
                  className="flex-1 px-3.5 py-2.5 bg-[#0f1012] border border-white/8 rounded-2xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-gold-primary"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-2xl bg-gold-primary text-[#050505] font-black text-xs uppercase tracking-wider hover:bg-gold-light transition-all shrink-0 flex items-center gap-1 shadow-[0_0_15px_rgba(232,200,141,0.2)]"
                >
                  <span>Join</span>
                </button>
              </form>
            )}
            <p className="text-[10px] text-zinc-500 font-mono">No spam. 1-click unsubscribe.</p>
          </div>
        </div>

        {/* Copyright & Security Verification Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-500 font-mono">
          <div className="flex items-center gap-2">
            <span className="font-bold text-zinc-300">LIMITLESS LOOKS VAULT™</span>
            <span>•</span>
            <span>© {new Date().getFullYear()} All Rights Reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span className="text-emerald-400">⚡ Verified Razorpay Webhook & Signed PDF Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
