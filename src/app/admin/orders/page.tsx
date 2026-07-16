"use client";

import React, { useState, useEffect } from "react";
import { Search, CheckCircle2, AlertCircle, ShieldCheck, RefreshCw, FileText } from "lucide-react";
import { formatINR } from "@/lib/utils";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/orders").then((r) => r.json());
      if (res.success) setOrders(res.orders || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      await fetch("/api/admin/orders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus })
      });
      fetchOrders();
    } catch (e) {
      console.error(e);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o.orderNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.user?.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.blueprint?.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "ALL" || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
            Orders & <span className="gold-gradient-text">Transactions</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Encrypted 256-bit Razorpay capture log, manual status overrides, and watermarked PDF audit trail.
          </p>
        </div>
        <button
          onClick={fetchOrders}
          className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-gold-primary/40 text-xs font-bold text-zinc-300 flex items-center gap-2 self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-gold-primary ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-4 rounded-2xl glass-panel border border-zinc-800">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Order Ref or Email..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-black border border-zinc-800 text-xs text-white focus:outline-none focus:border-gold-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {["ALL", "COMPLETED", "PENDING", "REFUNDED"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all shrink-0 ${
                filterStatus === st
                  ? "bg-gold-primary text-black shadow-md"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-3xl glass-panel border border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-black/60 border-b border-zinc-800 text-zinc-400 uppercase font-bold tracking-wider">
              <tr>
                <th className="py-4 px-6">Order Ref</th>
                <th className="py-4 px-6">Customer Email</th>
                <th className="py-4 px-6">Blueprint Title</th>
                <th className="py-4 px-6">Amount</th>
                <th className="py-4 px-6">Gateway ID</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="py-4 px-6 font-mono font-bold text-white">{ord.orderNumber}</td>
                  <td className="py-4 px-6 text-zinc-200">{ord.user?.email || "N/A"}</td>
                  <td className="py-4 px-6 font-semibold text-gold-light truncate max-w-[200px]">
                    {ord.blueprint?.title || "Limitless Blueprint"}
                  </td>
                  <td className="py-4 px-6 font-black text-white">{formatINR(ord.amount)}</td>
                  <td className="py-4 px-6 font-mono text-[11px] text-zinc-500">
                    {ord.paymentId || ord.razorpayOrderId || "PAY_PENDING"}
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold text-[10px] uppercase inline-flex items-center gap-1 ${
                        ord.status === "COMPLETED"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : ord.status === "PENDING"
                          ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                          : "bg-red-500/20 text-red-400 border border-red-500/30"
                      }`}
                    >
                      {ord.status === "COMPLETED" ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      <span>{ord.status}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    {ord.status !== "COMPLETED" && (
                      <button
                        onClick={() => handleUpdateStatus(ord.id, "COMPLETED")}
                        className="px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 font-bold text-[10px] transition-colors"
                      >
                        Force Verify
                      </button>
                    )}
                    {ord.status === "COMPLETED" && (
                      <button
                        onClick={() => handleUpdateStatus(ord.id, "REFUNDED")}
                        className="px-2.5 py-1 rounded bg-red-500/20 hover:bg-red-500/30 text-red-400 font-bold text-[10px] transition-colors"
                      >
                        Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-zinc-500">
                    No matching orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
