"use client";

import React, { useState, useEffect } from "react";
import { Plus, Trash2, Star, CheckCircle2, MessageSquare } from "lucide-react";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/reviews").then((r) => r.json());
      if (res.success) setReviews(res.reviews || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !comment) return;
    try {
      const res = await fetch("/api/admin/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userName, comment, rating, isVerified: true })
      }).then((r) => r.json());
      if (res.success) {
        setUserName("");
        setComment("");
        fetchReviews();
      }
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this review from the public social proof wall?")) return;
    try {
      await fetch(`/api/admin/reviews?id=${id}`, { method: "DELETE" });
      fetchReviews();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-wider">
          Verified <span className="gold-gradient-text">Reviews</span>
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Curate the public transformations and testimonials displayed on the homepage wall and blueprint detail pages.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Create Form */}
        <div className="lg:col-span-5 p-6 rounded-3xl glass-panel border border-gold-primary/30 space-y-5">
          <h3 className="text-base font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Plus className="w-4 h-4 text-gold-primary" />
            <span>Add Verified Testimonial</span>
          </h3>

          <form onSubmit={handleCreate} className="space-y-4 text-xs">
            <div>
              <label className="block text-zinc-400 mb-1 font-bold">Customer Name & Location</label>
              <input
                type="text"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="e.g. Rahul from Mumbai"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 font-bold">Rating (Out of 5)</label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-gold-light font-bold"
              >
                <option value={5}>⭐⭐⭐⭐⭐ (5.0 / 5.0)</option>
                <option value={4}>⭐⭐⭐⭐ (4.0 / 5.0)</option>
              </select>
            </div>

            <div>
              <label className="block text-zinc-400 mb-1 font-bold">Review Quote</label>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="The jawline routine added almost 3mm of angular definition..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-zinc-800 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gold-primary text-black font-black uppercase tracking-wider hover:bg-gold-light transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              Add To Wall
            </button>
          </form>
        </div>

        {/* List of Reviews */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">
            Social Proof Wall ({reviews.length})
          </h3>

          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r.id} className="p-5 rounded-2xl glass-panel border border-zinc-800 flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{r.userName}</span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  </div>
                  <div className="flex text-gold-primary">
                    {[...Array(r.rating || 5)].map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-gold-primary" />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-300 italic">"{r.comment}"</p>
                </div>

                <button
                  onClick={() => handleDelete(r.id)}
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition-colors border border-zinc-800 shrink-0"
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
