"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { BookOpen, Download, ShieldCheck, FileText, Lock, User, CheckCircle2, Sparkles, AlertCircle, ArrowRight } from "lucide-react";
import { formatINR } from "@/lib/utils";

interface LibraryClientProps {
  allBlueprints: any[];
}

export function LibraryClient({ allBlueprints }: LibraryClientProps) {
  const { user, unlockedBlueprintIds, setAuthModalOpen } = useAuth();
  const [activeTab, setActiveTab] = useState<"blueprints" | "invoices" | "settings">("blueprints");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const unlockedBlueprints = allBlueprints.filter((bp) => unlockedBlueprintIds.includes(bp.id));
  const lockedBlueprints = allBlueprints.filter((bp) => !unlockedBlueprintIds.includes(bp.id));

  const handleDownload = async (bp: any) => {
    setDownloadingId(bp.id);
    try {
      const res = await fetch(`/api/blueprints/download?blueprintId=${bp.id}&slug=${bp.slug}&email=${user?.email || ""}&userId=${user?.id || ""}`);
      if (res.status === 403) {
        const data = await res.json().catch(() => ({ error: "403 Forbidden: Access denied." }));
        alert(`🔒 Restricted Access: ${data.error || "You must purchase this blueprint before downloading."}`);
        return;
      }
      if (!res.ok) {
        const errData = await res.json().catch(() => ({ error: "Failed to generate watermarked PDF." }));
        throw new Error(errData.error || "Could not deliver watermarked PDF.");
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${bp.slug}-Limitless-Looks-Watermarked.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error("Download pipeline error:", err);
      alert(`⚠️ Secure Download Error: ${err.message || "Unable to deliver PDF at this moment. Please verify your purchase status or contact vault support."}`);
    } finally {
      setTimeout(() => setDownloadingId(null), 1000);
    }
  };

  const mockInvoices = [
    {
      id: "INV-LL-89420",
      orderNumber: "ORD-2026-X9K2",
      date: "July 16, 2026",
      amount: 29.0,
      status: "PAID (Razorpay Verified)",
      product: "Jawline Architecture & Stature Blueprints"
    },
    {
      id: "INV-LL-74112",
      orderNumber: "ORD-2026-F3L8",
      date: "July 15, 2026",
      amount: 29.0,
      status: "PAID (Razorpay Verified)",
      product: "Hunter Eyes Protocol Manual"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 pb-32 font-sans">
      {/* Header (`Apple x Linear` styling) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/8 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-gold-primary mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Encrypted Customer Vault</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
            My <span className="gold-gradient-text">Library</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
            Access your verified lookmaxing PDF blueprints, transaction invoices, and watermarked downloads.
          </p>
        </div>

        {user ? (
          <div className="flex items-center gap-3.5 p-3.5 rounded-2xl glass-panel bg-[#0f1012] border border-white/10 text-xs">
            <img
              src={user.avatarUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"}
              alt={user.name}
              className="w-11 h-11 rounded-xl object-cover border border-gold-primary/40"
            />
            <div>
              <span className="block font-black text-white">{user.name}</span>
              <span className="text-zinc-400 text-[11px] font-mono">{user.email}</span>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold ml-2 border border-emerald-500/30">
              Verified
            </span>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-2 text-gold-primary font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Viewing in Vault Guest Mode. Log in to sync devices.</span>
            </div>
            <button
              onClick={() => setAuthModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-gold-primary text-[#050505] font-black text-[10px] uppercase tracking-wider shrink-0"
            >
              Log In
            </button>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/8 gap-8 text-xs font-mono font-bold uppercase tracking-wider">
        <button
          onClick={() => setActiveTab("blueprints")}
          className={`pb-3.5 border-b-2 transition-all flex items-center gap-2.5 ${
            activeTab === "blueprints"
              ? "border-gold-primary text-gold-primary"
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Purchased Blueprints ({unlockedBlueprints.length})</span>
        </button>
        <button
          onClick={() => setActiveTab("invoices")}
          className={`pb-3.5 border-b-2 transition-all flex items-center gap-2.5 ${
            activeTab === "invoices"
              ? "border-gold-primary text-gold-primary"
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Purchase History & Invoices</span>
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`pb-3.5 border-b-2 transition-all flex items-center gap-2.5 ${
            activeTab === "settings"
              ? "border-gold-primary text-gold-primary"
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          <User className="w-4 h-4" />
          <span>Security & Watermarking</span>
        </button>
      </div>

      {/* Tab 1: Purchased Blueprints */}
      {activeTab === "blueprints" && (
        <div className="space-y-12">
          {unlockedBlueprints.length === 0 ? (
            <div className="p-14 rounded-3xl glass-panel bg-[#0f1012] border border-white/10 text-center space-y-5 max-w-xl mx-auto my-6 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
              <div className="w-16 h-16 rounded-2xl bg-[#050505] border border-white/10 flex items-center justify-center mx-auto text-zinc-500 shadow-inner">
                <BookOpen className="w-8 h-8 text-gold-primary/60" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-white uppercase tracking-wide">Personal Vault Empty</h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-md mx-auto">
                  You have not yet verified any lookmaxing blueprints. Select a manual below to instantly unlock lifetime ownership and high-definition watermarked PDF download.
                </p>
              </div>
              <div className="pt-3">
                <Link
                  href="/#blueprints"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary text-[#050505] font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_30px_rgba(232,200,141,0.3)]"
                >
                  <span>Explore Vault Blueprints</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {unlockedBlueprints.map((bp) => (
                <div
                  key={bp.id}
                  className="p-6 rounded-3xl glass-panel bg-[#0f1012] border border-gold-primary/40 shadow-2xl flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={bp.coverUrl}
                      alt={bp.title}
                      className="w-16 h-22 object-cover rounded-xl border border-white/15 shrink-0 shadow-lg"
                    />
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 mb-1.5">
                        ✓ Verified Ownership
                      </span>
                      <h4 className="text-base font-black text-white uppercase tracking-wide group-hover:text-gold-primary transition-colors">
                        {bp.title}
                      </h4>
                      <p className="text-xs font-mono text-zinc-400 mt-0.5">{bp.pages} Pages • Watermarked PDF</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownload(bp)}
                    disabled={downloadingId === bp.id}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary text-[#050505] font-black text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(232,200,141,0.3)] hover:scale-105 transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
                  >
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>{downloadingId === bp.id ? "Encrypting PDF..." : "Download PDF"}</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Locked Recommendations inside Library */}
          {lockedBlueprints.length > 0 && (
            <div className="pt-8 border-t border-white/8 space-y-6">
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">
                Complete Your Scientific Vault ({lockedBlueprints.length} Available):
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {lockedBlueprints.slice(0, 3).map((bp) => (
                  <Link
                    key={bp.id}
                    href={`/blueprints/${bp.slug}`}
                    className="p-4 rounded-2xl bg-[#0f1012] border border-white/8 hover:border-gold-primary/40 transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={bp.coverUrl} alt={bp.title} className="w-11 h-14 object-cover rounded-lg shrink-0 border border-white/10" />
                      <div className="min-w-0">
                        <h5 className="text-xs font-black text-white truncate group-hover:text-gold-primary transition-colors uppercase">{bp.title}</h5>
                        <span className="text-[10px] font-mono text-gold-primary">Founder Offer • {formatINR(bp.price)}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-gold-primary group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Purchase History & Invoices */}
      {activeTab === "invoices" && (
        <div className="space-y-6 font-mono">
          <div className="rounded-3xl glass-panel bg-[#0f1012] border border-white/10 overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/8 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Verified Razorpay Transaction Receipts</h3>
              <span className="text-xs text-zinc-500">256-Bit SSL Encrypted Audit Trail</span>
            </div>

            <div className="divide-y divide-white/8">
              {mockInvoices.map((inv) => (
                <div key={inv.id} className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-sm font-bold text-gold-primary">{inv.id}</span>
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        {inv.status}
                      </span>
                    </div>
                    <p className="text-xs font-sans font-bold text-white">{inv.product}</p>
                    <p className="text-[11px] text-zinc-400">Order Ref: {inv.orderNumber} • Date: {inv.date}</p>
                  </div>

                  <div className="flex items-center gap-5 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="text-lg font-black text-white">{formatINR(inv.amount)}</span>
                    <button
                      onClick={() => alert(`Downloading signed Razorpay invoice receipt ${inv.id}.pdf`)}
                      className="px-4 py-2 rounded-xl bg-[#050505] border border-white/15 hover:border-gold-primary/40 text-xs font-bold text-zinc-300 flex items-center gap-2 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-gold-primary" />
                      <span>Invoice PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Security & Watermarking Protocol */}
      {activeTab === "settings" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-7 sm:p-8 rounded-3xl glass-panel bg-[#0f1012] border border-white/10 space-y-6">
            <h3 className="text-base font-black text-white uppercase tracking-wide">Account Profile & Security</h3>
            <div className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-zinc-400 mb-1">Vault Member Name</label>
                <input
                  type="text"
                  defaultValue={user?.name || "Verified Member"}
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#050505] border border-white/15 text-white focus:outline-none focus:border-gold-primary"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Verified Email (Stamped across PDFs)</label>
                <input
                  type="email"
                  disabled
                  defaultValue={user?.email || "alex@vaultmember.com"}
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#050505]/60 border border-white/8 text-zinc-500 cursor-not-allowed"
                />
              </div>
              <button
                onClick={() => alert("Account security preferences encrypted & saved.")}
                className="w-full py-4 rounded-2xl bg-gold-primary text-[#050505] font-black uppercase tracking-wider hover:scale-102 transition-all shadow-[0_0_20px_rgba(232,200,141,0.25)]"
              >
                Update Vault Credentials
              </button>
            </div>
          </div>

          <div className="p-7 sm:p-8 rounded-3xl glass-panel bg-[#0f1012] border border-white/10 space-y-6">
            <h3 className="text-base font-black text-white uppercase tracking-wide">Cryptographic Watermark System</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Every PDF manual downloaded from your vault is dynamically generated via `pdf-lib` and indelibly stamped with your unique 256-bit hash, order ID, and email address across the bottom margin of all pages.
            </p>
            <div className="p-4 rounded-2xl bg-[#050505] border border-gold-primary/30 text-xs font-mono text-zinc-300 space-y-1.5 shadow-inner">
              <span className="block text-gold-primary font-bold">WATERMARK FOOTER SAMPLE:</span>
              <span className="block text-zinc-400 text-[11px]">Licensed exclusively to: {user?.email || "alex@vaultmember.com"}</span>
              <span className="block text-zinc-500 text-[10px]">Signature Hash: SHA256_9f8d2b1a4c3e7b0011a</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Anti-Piracy Encryption Active</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
