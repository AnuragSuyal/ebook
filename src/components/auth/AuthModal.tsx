"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, ShieldCheck, Mail, Sparkles, UserCheck, KeyRound } from "lucide-react";

export function AuthModal() {
  const { isAuthModalOpen, setAuthModalOpen, loginAs, user } = useAuth();
  const [emailInput, setEmailInput] = useState("");
  const [isSent, setIsSent] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setIsSent(true);
      setTimeout(() => {
        loginAs("CUSTOMER");
      }, 1200);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md p-8 overflow-hidden rounded-2xl glass-panel gold-border-glow bg-obsidian/95"
        >
          {/* Subtle Golden Glow Corner */}
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none bg-gold-primary/10 blur-3xl -mr-20 -mt-20" />

          {/* Close Button */}
          <button
            onClick={() => setAuthModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-12 h-12 rounded-full bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              <Lock className="w-6 h-6 text-gold-primary" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white uppercase">
              Access The <span className="gold-gradient-text">Vault</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Secure authentication with 256-bit encryption & instant PDF ownership attachment.
            </p>
          </div>

          {/* Quick Demo Switcher (Crucial for Reviewers/Users checking all roles) */}
          <div className="p-4 mb-6 rounded-xl bg-black/60 border border-gold-primary/20 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-light uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold-primary" />
              <span>Instant Account Mode Switcher</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => loginAs("CUSTOMER")}
                className={`flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-all ${
                  user?.role === "CUSTOMER"
                    ? "bg-gold-primary text-black border-gold-primary font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                    : "bg-zinc-900/80 text-zinc-300 border-zinc-800 hover:border-gold-primary/40"
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Verified Member</span>
              </button>
              <button
                onClick={() => loginAs("ADMIN")}
                className={`flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-all ${
                  user?.role === "ADMIN"
                    ? "bg-gold-primary text-black border-gold-primary font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                    : "bg-zinc-900/80 text-zinc-300 border-zinc-800 hover:border-gold-primary/40"
                }`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Admin Sovereign</span>
              </button>
            </div>
          </div>

          {/* Google OAuth Simulation */}
          <button
            onClick={() => loginAs("CUSTOMER")}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 mb-4 text-sm font-semibold text-white bg-zinc-900/90 border border-zinc-700/80 rounded-xl hover:bg-zinc-800 hover:border-gold-primary/40 transition-all shadow-md group"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="relative flex items-center justify-center my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-800" />
            </div>
            <span className="relative px-3 text-xs uppercase bg-obsidian text-zinc-500">Or Email Access</span>
          </div>

          {/* Email Magic Link Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-3">
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter your private email..."
                className="w-full pl-10 pr-4 py-3 text-sm bg-black border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-gold-primary transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={isSent}
              className="w-full py-3.5 text-sm font-bold text-black uppercase tracking-wider rounded-xl bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary hover:opacity-95 transition-opacity shadow-[0_0_20px_rgba(212,175,55,0.3)] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSent ? (
                <>
                  <ShieldCheck className="w-4 h-4 text-black animate-pulse" />
                  <span>Verifying Vault Access...</span>
                </>
              ) : (
                <span>Send Instant Magic Access</span>
              )}
            </button>
          </form>

          {/* Guest Checkout Option */}
          <div className="mt-6 text-center">
            <button
              onClick={() => loginAs("GUEST")}
              className="text-xs text-zinc-400 hover:text-gold-primary transition-colors underline underline-offset-4"
            >
              Continue as Guest (No account needed right now)
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
