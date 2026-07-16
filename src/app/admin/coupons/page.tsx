"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Tag, CheckCircle2, Zap } from "lucide-react";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [discountValue, setDiscountValue] = useState(90);
  const [maxUses, setMaxUses] = useState(500);

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/coupons").then((r) => r.json());
      if (res.success) setCoupons(res.coupons || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    try {
      const res = await fetch("/api/admin/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, discountValue, maxUses })
      }).then((r) => r.json());
      if (res.success) {
        setCode("");
        fetchCoupons();
      } else {
        alert(res.error || "Error creating coupon");
      }
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleDelete = async (id: string, codeName: string) => {
    if (!confirm(`Permanently remove voucher code "${codeName}"?`)) return;
    try {
      await fetch(`/api/admin/coupons?id=${id}`, { method: "DELETE" });
      fetchCoupons();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
          Coupons & <span className="gold-gradient-text">Promotions</span>
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Create limited-time percentage drops (like FOUNDER90 or VIPFREE) to maximize conversion from Instagram Reels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Create Form */}
        <div className="lg:col-span-5 p-6 rounded-3xl glass-panel border border-gold-primary/30 space-y-5">
          <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Plus className="w-4 h-4 text-gold-primary" />
            <span>Create Promotional Code</span>
          </h3>

          <form onSubmit={handleCreate} className="space-y-4 text-xs">
            <div>
              <label className="block text-zinc-400 mb-1 font-bold">Voucher Code</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. REELS90 or VIPFREE"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white font-mono uppercase focus:outline-none focus:border-gold-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-400 mb-1 font-bold">Discount (%)</label>
                <input
                  type="number"
                  required
                  value={discountValue}
                  onChange={(e) => setDiscountValue(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-gold-light font-bold"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1 font-bold">Max Uses</label>
                <input
                  type="number"
                  required
                  value={maxUses}
                  onChange={(e) => setMaxUses(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gold-primary text-black font-black uppercase tracking-wider hover:bg-gold-light transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              Publish Coupon Drop
            </button>
          </form>
        </div>

        {/* List of Coupons */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">
            Active Coupon Inventory ({coupons.length})
          </h3>

          <div className="space-y-3">
            {coupons.map((c) => (
              <div
                key={c.id}
                className="p-5 rounded-2xl glass-panel border border-zinc-800 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gold-primary/20 flex items-center justify-center text-gold-primary shrink-0 font-mono font-bold">
                    %
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-mono font-black text-white">{c.code}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        {c.discountValue}% OFF
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      Redeemed: <strong className="text-zinc-300">{c.usedCount}</strong> / {c.maxUses} uses
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(c.id, c.code)}
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition-colors border border-zinc-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
