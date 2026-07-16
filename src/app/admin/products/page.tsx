"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit3, Trash2, Eye, EyeOff, Check, X, BookOpen, Sparkles, AlertTriangle } from "lucide-react";
import { formatINR } from "@/lib/utils";

export default function AdminProductsPage() {
  const [blueprints, setBlueprints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    tagline: "",
    description: "",
    price: 29,
    originalPrice: 299,
    pages: 104,
    coverUrl: "",
    whatYouWillLearn: ["Exact anatomical guidelines", "Step-by-step daily routine"],
    isEnabled: true
  });

  const fetchBlueprints = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/blueprints").then((r) => r.json());
      if (res.success) setBlueprints(res.blueprints || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlueprints();
  }, []);

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      title: "",
      slug: "",
      tagline: "Exclusive Scientific Protocol",
      description: "A high-density self-improvement manual.",
      price: 29,
      originalPrice: 299,
      pages: 100,
      coverUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
      whatYouWillLearn: ["Exact anatomical guidelines", "Step-by-step daily routine"],
      isEnabled: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (bp: any) => {
    setEditingItem(bp);
    let parsedLearn = ["Exact anatomical guidelines"];
    try {
      parsedLearn = typeof bp.whatYouWillLearn === "string" ? JSON.parse(bp.whatYouWillLearn) : bp.whatYouWillLearn;
    } catch (e) {}

    setFormData({
      title: bp.title,
      slug: bp.slug,
      tagline: bp.tagline || "",
      description: bp.description || "",
      price: bp.price,
      originalPrice: bp.originalPrice,
      pages: bp.pages,
      coverUrl: bp.coverUrl,
      whatYouWillLearn: parsedLearn || [],
      isEnabled: bp.isEnabled
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingItem ? "PUT" : "POST";
      const payload = editingItem ? { ...formData, id: editingItem.id } : formData;

      const res = await fetch("/api/admin/blueprints", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then((r) => r.json());

      if (res.success) {
        setIsModalOpen(false);
        fetchBlueprints();
      } else {
        alert(res.error || "Failed to save blueprint");
      }
    } catch (err: any) {
      alert(err.message || "Error saving");
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to permanently remove "${title}" from the catalog?`)) return;
    try {
      const res = await fetch(`/api/admin/blueprints?id=${id}`, { method: "DELETE" }).then((r) => r.json());
      if (res.success) fetchBlueprints();
    } catch (e) {
      console.error(e);
    }
  };

  const toggleStatus = async (bp: any) => {
    try {
      await fetch("/api/admin/blueprints", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: bp.id, isEnabled: !bp.isEnabled })
      });
      fetchBlueprints();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
            Blueprint <span className="gold-gradient-text">Catalog</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage your digital product vault, adjust founder pricing, and configure preview interior pages.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary text-black font-black text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-105 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add New Blueprint</span>
        </button>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blueprints.map((bp) => (
          <div
            key={bp.id}
            className={`p-6 rounded-3xl glass-panel border transition-all flex flex-col justify-between space-y-5 ${
              bp.isEnabled ? "border-zinc-800 hover:border-gold-primary/40 shadow-xl" : "border-red-500/30 opacity-60"
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <img src={bp.coverUrl} alt={bp.title} className="w-16 h-20 object-cover rounded-xl border border-zinc-700 shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-gold-primary font-bold uppercase tracking-wider block truncate">
                    {bp.tagline || "Lookmaxing Vault"}
                  </span>
                  <h3 className="text-base font-black text-white uppercase tracking-wide truncate mt-0.5">
                    {bp.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-lg font-black text-white">{formatINR(bp.price)}</span>
                    <span className="text-xs text-zinc-500 line-through">{formatINR(bp.originalPrice)}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gold-primary/20 text-gold-light">
                      {bp.pages} Pages
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                {bp.description}
              </p>
            </div>

            {/* Actions Bar */}
            <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-2">
              <button
                onClick={() => toggleStatus(bp)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                  bp.isEnabled ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
                }`}
              >
                {bp.isEnabled ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{bp.isEnabled ? "Active" : "Disabled"}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(bp)}
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors border border-zinc-800"
                >
                  <Edit3 className="w-4 h-4 text-gold-primary" />
                </button>
                <button
                  onClick={() => handleDelete(bp.id, bp.title)}
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition-colors border border-zinc-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-2xl p-6 sm:p-8 rounded-3xl glass-panel bg-obsidian border border-gold-primary/40 shadow-2xl text-white my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black uppercase tracking-wider mb-6">
              {editingItem ? "Edit Blueprint Manual" : "Add New Vault Blueprint"}
            </h3>

            <form onSubmit={handleSave} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">Blueprint Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">URL Slug (e.g. jawline-maxxing)</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="Auto-generated if empty"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">Launch Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-gold-light font-bold text-sm"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">Original Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-zinc-400 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-bold">Total Pages</label>
                  <input
                    type="number"
                    required
                    value={formData.pages}
                    onChange={(e) => setFormData({ ...formData, pages: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-bold">Cover Image URL</label>
                <input
                  type="text"
                  value={formData.coverUrl}
                  onChange={(e) => setFormData({ ...formData, coverUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-bold">Tagline Subtitle</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-bold">Comprehensive Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-zinc-900 text-zinc-400 font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gold-primary text-black font-black uppercase tracking-wider hover:bg-gold-light shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  {editingItem ? "Update Blueprint" : "Publish Blueprint"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
