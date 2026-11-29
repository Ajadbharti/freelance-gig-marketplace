"use client";

import { useState, useEffect } from "react";
import { Edit3, Package, X } from "lucide-react";
import { GIG_CATEGORIES } from "./adminGigsData";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminGigEditModal({
  isOpen,
  onClose,
  gig,
  onSave,
}) {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    category: "Web Development",
    subcategory: "",
    startingPrice: 500,
    status: "Published",
    tagsStr: "",
    description: "",
  });

  useEffect(() => {
    if (gig) {
      setFormData({
        title: gig.title || "",
        category: gig.category || "Web Development",
        subcategory: gig.subcategory || "",
        startingPrice: gig.startingPrice || 100,
        status: gig.status || "Published",
        tagsStr: (gig.tags || []).join(", "),
        description: gig.description || "",
      });
    }
  }, [gig]);

  if (!isOpen || !gig) return null;

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.title.trim()) {
      showToast("Gig title is required", "error");
      return;
    }

    const parsedTags = formData.tagsStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const updated = {
      ...gig,
      title: formData.title.trim(),
      category: formData.category,
      subcategory: formData.subcategory.trim(),
      startingPrice: Number(formData.startingPrice) || gig.startingPrice,
      status: formData.status,
      tags: parsedTags.length > 0 ? parsedTags : gig.tags,
      description: formData.description.trim(),
    };

    onSave(updated);
    showToast(`Gig "${updated.title}" updated successfully`, "success");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 animate-in zoom-in-95 duration-200 my-8">
        {/* Header */}
        <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
              <Edit3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Edit Marketplace Gig
              </h3>
              <p className="text-[11px] text-slate-500 font-mono">
                {gig.id} • Seller: {gig.freelancer.name}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Gig Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 font-semibold"
              >
                {GIG_CATEGORIES.filter((c) => c !== "All Categories").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Subcategory */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Subcategory</label>
              <input
                type="text"
                value={formData.subcategory}
                onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Starting Price */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Starting Price ($ USD)</label>
              <input
                type="number"
                min="5"
                max="10000"
                value={formData.startingPrice}
                onChange={(e) => setFormData({ ...formData, startingPrice: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
              />
            </div>

            {/* Status */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Gig Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 font-semibold"
              >
                <option value="Published">Published (Live)</option>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending Approval</option>
                <option value="Draft">Draft</option>
                <option value="Suspended">Suspended</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Search Tags */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Search Tags (comma separated)</label>
            <input
              type="text"
              value={formData.tagsStr}
              onChange={(e) => setFormData({ ...formData, tagsStr: e.target.value })}
              placeholder="Next.js, React, Tailwind, SaaS..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
            />
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Gig Description</label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shadow-xs cursor-pointer"
            >
              Save Gig Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
