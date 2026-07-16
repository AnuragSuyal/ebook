"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import { Lock, BookOpen, Crown, LogIn, ChevronDown, Sparkles, ArrowRight } from "lucide-react";

export function Navbar() {
  const { user, setAuthModalOpen, logout } = useAuth();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Never render admin links or fake counters on customer pages
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ${
        scrolled
          ? "bg-[#050505]/85 backdrop-blur-2xl border-b border-white/8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.9)] py-3.5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Apple-Style Minimal Branding */}
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-primary via-gold-light to-gold-dark p-[1px] shadow-[0_0_20px_rgba(232,200,141,0.25)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#050505] rounded-[15px] flex items-center justify-center">
              <Crown className="w-4 h-4 text-gold-primary group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-black tracking-widest text-white uppercase flex items-center gap-1.5">
              Limitless <span className="gold-gradient-text">Looks</span>
            </span>
            <span className="text-[9px] tracking-widest text-zinc-400 font-mono hidden sm:block uppercase">
              Exclusive Scientific Vault
            </span>
          </div>
        </Link>

        {/* Navigation Links (Pure Customer Immersion) */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest uppercase">
          <Link
            href="/"
            className={`transition-colors hover:text-gold-primary ${
              pathname === "/" ? "text-gold-primary font-black" : "text-zinc-300"
            }`}
          >
            The Vault
          </Link>
          <Link
            href="/#blueprints"
            className="text-zinc-300 hover:text-gold-primary transition-colors"
          >
            Blueprints Grid
          </Link>
          <Link
            href="/library"
            className={`flex items-center gap-2 transition-colors hover:text-gold-primary ${
              pathname === "/library" ? "text-gold-primary font-black" : "text-zinc-300"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-gold-primary" />
            <span>My Library</span>
          </Link>
        </nav>

        {/* Right CTA & Customer Profile */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/8 text-[11px] font-mono text-zinc-400">
            <Lock className="w-3 h-3 text-gold-primary" />
            <span>256-Bit SSL Encrypted</span>
          </div>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 px-4 py-2 rounded-2xl glass-panel hover:border-gold-primary/40 transition-all text-xs font-bold uppercase tracking-wider"
              >
                <div className="w-6 h-6 rounded-xl bg-gold-primary/20 border border-gold-primary/40 flex items-center justify-center text-[11px] font-black text-gold-light">
                  {user.name.charAt(0)}
                </div>
                <span className="max-w-[130px] truncate text-white hidden sm:inline">{user.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
              </button>

              {dropdownOpen && (
                <div
                  onMouseLeave={() => setDropdownOpen(false)}
                  className="absolute right-0 mt-2.5 w-60 p-3 rounded-3xl glass-panel bg-[#0f1012] border border-white/10 shadow-2xl flex flex-col gap-2 z-50"
                >
                  <div className="p-2 border-b border-white/8">
                    <p className="text-xs font-black text-white truncate">{user.name}</p>
                    <p className="text-[10px] text-zinc-400 truncate font-mono">{user.email}</p>
                    <span className="inline-block mt-1.5 px-2 py-0.5 rounded text-[8px] font-bold tracking-widest uppercase bg-gold-primary/15 text-gold-primary border border-gold-primary/30">
                      Verified Member
                    </span>
                  </div>

                  <Link
                    href="/library"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 p-2 text-xs font-bold text-zinc-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-gold-primary" />
                    <span>My Purchased Blueprints</span>
                  </Link>

                  <button
                    onClick={() => {
                      logout();
                      setDropdownOpen(false);
                    }}
                    className="flex items-center gap-2.5 p-2 text-xs font-bold text-red-400 hover:bg-red-500/10 rounded-xl transition-colors text-left w-full border-t border-white/8 pt-3 mt-1"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Sign Out of Vault</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-black tracking-widest uppercase rounded-2xl bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary text-[#050505] shadow-[0_0_25px_rgba(232,200,141,0.25)] hover:scale-105 transition-all active:scale-95"
            >
              <LogIn className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Vault Access</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
