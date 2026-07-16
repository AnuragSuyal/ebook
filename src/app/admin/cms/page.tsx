"use client";

import React, { useState, useEffect } from "react";
import { Settings, ShieldCheck, Zap, Save, CheckCircle2, Sliders } from "lucide-react";

export default function AdminCmsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // CMS Settings State
  const [cms, setCms] = useState({
    heroHeadline: "Unlock Your Genetic Potential",
    heroSubtitle: "Scientifically organized premium blueprints designed to help you optimize your appearance, confidence and self-improvement journey.",
    ctaPrimaryText: "Unlock Collection (₹29)",
    ctaSecondaryText: "Browse Blueprints",
    bannerText: "⚡ LIMITED FOUNDER LAUNCH: 90% OFF ALL BLUEPRINTS TODAY ONLY (₹29 vs ₹299)"
  });

  // Gateway Mode State
  const [isSandboxMode, setIsSandboxMode] = useState(true);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/settings").then((r) => r.json());
      if (res.success && res.settings) {
        const cmsSetting = res.settings.find((s: any) => s.key === "homepage_cms");
        const gwSetting = res.settings.find((s: any) => s.key === "payment_gateway");

        if (cmsSetting?.value) {
          try { setCms({ ...cms, ...JSON.parse(cmsSetting.value) }); } catch (e) {}
        }
        if (gwSetting?.value) {
          try {
            const parsedGw = JSON.parse(gwSetting.value);
            if (parsedGw.isSandboxMode !== undefined) setIsSandboxMode(parsedGw.isSandboxMode);
          } catch (e) {}
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await Promise.all([
        fetch("/api/admin/settings", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: "homepage_cms", value: cms })
        }),
        fetch("/api/admin/settings", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: "payment_gateway", value: { isSandboxMode } })
        })
      ]);
      alert("All site settings and gateway configurations saved successfully!");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
          CMS & <span className="gold-gradient-text">Settings</span>
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Customize homepage text, conversion CTAs, and toggle between interactive Sandbox verification and live Razorpay checkout.
        </p>
      </div>

      <form onSubmit={handleSaveAll} className="space-y-8">
        {/* Payment Gateway Switch Card */}
        <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-gold-primary/40 space-y-5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500 flex items-center justify-center text-blue-400">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white uppercase tracking-wide">Razorpay Gateway Operating Mode</h3>
                <p className="text-xs text-zinc-400">Control how visitors experience checkout & signature verification</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSandboxMode(!isSandboxMode)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
                isSandboxMode
                  ? "bg-amber-500/20 border border-amber-500 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                  : "bg-emerald-500/20 border border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>{isSandboxMode ? "Sandbox Simulation Mode (Active)" : "Live API Mode (Active)"}</span>
            </button>
          </div>

          <p className="text-xs text-zinc-300 leading-relaxed">
            {isSandboxMode
              ? "⚡ In Sandbox Simulation Mode, clicking checkout launches our high-fidelity simulated UPI/Card payment overlay. This guarantees instant verification testing right on localhost without requiring live bank credentials or live API keys."
              : "🟢 In Live API Mode, checkout opens the live window.Razorpay checkout overlay and verifies webhooks via process.env.RAZORPAY_KEY_SECRET."}
          </p>
        </div>

        {/* Homepage CMS Editor Card */}
        <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-zinc-800 space-y-6">
          <h3 className="text-base font-bold text-white uppercase tracking-wide border-b border-zinc-800 pb-4">
            Homepage Content & Conversion Copy
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-zinc-400 mb-1 font-bold uppercase tracking-wider">Top Urgency Ribbon Banner</label>
              <input
                type="text"
                value={cms.bannerText}
                onChange={(e) => setCms({ ...cms, bannerText: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-gold-light font-bold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-400 mb-1 font-bold uppercase tracking-wider">Hero Headline</label>
                <input
                  type="text"
                  value={cms.heroHeadline}
                  onChange={(e) => setCms({ ...cms, heroHeadline: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-white font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1 font-bold uppercase tracking-wider">Primary CTA Button</label>
                <input
                  type="text"
                  value={cms.ctaPrimaryText}
                  onChange={(e) => setCms({ ...cms, ctaPrimaryText: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-white font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 font-bold uppercase tracking-wider">Hero Subtitle</label>
              <textarea
                rows={3}
                value={cms.heroSubtitle}
                onChange={(e) => setCms({ ...cms, heroSubtitle: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-white"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 font-bold uppercase tracking-wider">Secondary CTA Button</label>
              <input
                type="text"
                value={cms.ctaSecondaryText}
                onChange={(e) => setCms({ ...cms, ctaSecondaryText: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-800 text-white"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="py-4 px-8 rounded-2xl bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary text-black font-black text-sm uppercase tracking-widest shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-102 transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving Configurations..." : "Save All Configurations"}</span>
        </button>
      </form>
    </div>
  );
}
