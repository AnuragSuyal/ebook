"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tag,
  MessageSquare,
  Settings,
  ShieldAlert,
  ArrowLeft,
  Crown,
  Menu,
  X,
  LogOut,
  Lock,
  KeyRound
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, adminAuthenticate, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState(false);

  const navItems = [
    { name: "Overview & Analytics", href: "/admin", icon: LayoutDashboard },
    { name: "Blueprint Catalog", href: "/admin/products", icon: Package },
    { name: "Orders & Transactions", href: "/admin/orders", icon: ShoppingCart },
    { name: "Coupons & Discounts", href: "/admin/coupons", icon: Tag },
    { name: "Verified Reviews", href: "/admin/reviews", icon: MessageSquare },
    { name: "CMS & Site Settings", href: "/admin/cms", icon: Settings }
  ];

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = adminAuthenticate(passwordInput);
    if (success) {
      setAuthError(false);
      setPasswordInput("");
    } else {
      setAuthError(true);
    }
  };

  // Rule #1 & #17: If user is not authenticated as administrator, show strict 403 / Admin Login gate
  if (user?.role !== "ADMIN") {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full p-8 rounded-3xl glass-panel bg-[#0f1012] border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.95)] text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-red-500/15 border border-red-500/30 flex items-center justify-center mx-auto text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
            <Lock className="w-8 h-8 stroke-[2.5]" />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-red-500/10 text-red-400 border border-red-500/20">
              403 • Restricted Access
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wide">
              Administrator Authentication
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              This terminal is strictly reserved for Limitless Looks executive administrators. Please enter your secure passkey to decrypt command center access.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-3 pt-2">
            <div className="relative">
              <KeyRound className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setAuthError(false);
                }}
                placeholder="Enter Vault Admin Passkey (admin123)..."
                className="w-full pl-10 pr-4 py-3.5 bg-[#050505] border border-white/15 rounded-2xl text-xs font-mono text-white placeholder-zinc-600 focus:outline-none focus:border-gold-primary transition-colors"
              />
            </div>

            {authError && (
              <p className="text-[11px] font-mono text-red-400 font-bold">
                Access Denied: Invalid Passkey Signature.
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-[#050505] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary shadow-[0_0_25px_rgba(232,200,141,0.3)] hover:scale-102 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Decrypt Admin Terminal</span>
            </button>
          </form>

          <div className="pt-4 border-t border-white/8 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <Link href="/" className="hover:text-gold-primary transition-colors flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Storefront</span>
            </Link>
            <span>SHA-256 Auth Guard</span>
          </div>
        </div>
      </div>
    );
  }

  // Once authenticated as ADMIN, render command center clean without any public role toggles (`Rule #1`)
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col lg:flex-row font-sans">
      {/* Mobile Top Bar */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-[#0f1012] border-b border-white/10 z-30">
        <Link href="/admin" className="flex items-center gap-2.5">
          <Crown className="w-5 h-5 text-gold-primary" />
          <span className="font-black tracking-wider uppercase text-sm font-mono">Limitless Command</span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-[#050505] border border-white/10 text-zinc-300"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation (`Apple x Linear` Command Sidebar) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-72 bg-[#0f1012] border-r border-white/8 flex flex-col justify-between p-6 z-40 transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="space-y-8">
          {/* Brand & Sovereign Status */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-primary via-gold-light to-gold-primary p-[1px]">
                <div className="w-full h-full bg-[#050505] rounded-[15px] flex items-center justify-center">
                  <Crown className="w-4 h-4 text-gold-primary" />
                </div>
              </div>
              <div>
                <span className="block text-sm font-black tracking-widest uppercase text-white font-mono">Vault Command</span>
                <span className="block text-[10px] font-mono text-gold-primary">Sovereign Admin Panel</span>
              </div>
            </Link>

            <div className="p-3.5 rounded-2xl bg-[#050505] border border-white/8 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span className="font-bold text-white">Sovereign Session Active</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 font-mono">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider transition-all ${
                    isActive
                      ? "bg-gold-primary/15 border border-gold-primary/30 text-gold-primary shadow-md"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-gold-primary" : "text-zinc-500"}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Actions */}
        <div className="space-y-3 pt-6 border-t border-white/8 font-mono">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-[#050505] hover:bg-white/5 border border-white/8 text-xs font-bold uppercase tracking-wider text-zinc-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-gold-primary" />
            <span>Storefront View</span>
          </Link>

          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[11px] font-bold uppercase tracking-wider transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock & Sign Out Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Command Center Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
