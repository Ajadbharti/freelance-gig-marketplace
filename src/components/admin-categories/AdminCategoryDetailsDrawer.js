"use client";

import { useEffect } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  DollarSign,
  Edit3,
  ExternalLink,
  Layers,
  Package,
  Power,
  Sparkles,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { renderCategoryIcon } from "./AdminCategoriesGrid";

export default function AdminCategoryDetailsDrawer({
  category,
  isOpen,
  onClose,
  onEdit,
  onToggleStatus,
  onDelete,
}) {
  // ESC key support to close drawer
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !category) return null;

  const isActive = category.status === "Active";

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <aside className="w-screen max-w-md sm:max-w-lg bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-200/90 flex items-center justify-between bg-slate-50/70">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-violet-500/20 shrink-0">
                {renderCategoryIcon(category.icon, "w-6 h-6")}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-black text-slate-900 font-headline leading-tight">
                    {category.name}
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                      }`}
                    />
                    {category.status}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {category.id} • /{category.slug}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition cursor-pointer"
              title="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body Scrollable */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Category Cover Image or Banner */}
            {category.coverImage ? (
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xs h-40 w-full group">
                <img
                  src={category.coverImage}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent flex items-end p-4">
                  <span className="text-xs font-semibold text-white/90 flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Marketplace Catalog Category
                  </span>
                </div>
              </div>
            ) : (
              <div className="h-28 rounded-2xl bg-gradient-to-br from-violet-500/10 via-indigo-500/10 to-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-400 text-xs font-medium">
                No cover banner uploaded
              </div>
            )}

            {/* Description Card */}
            <div className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-4 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Category Description
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {category.description}
              </p>
            </div>

            {/* Key Statistics Grid */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Marketplace Metrics
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-xl border border-slate-200/90 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-1">
                    <Package className="w-3.5 h-3.5 text-violet-600" />
                    <span>Total Gigs</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 font-headline">
                    {category.gigsCount.toLocaleString()}
                  </div>
                  <span className="text-[10px] text-slate-500">
                    Live freelancer gigs
                  </span>
                </div>

                <div className="bg-white rounded-xl border border-slate-200/90 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Orders Done</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 font-headline">
                    {(category.totalOrdersDelivered || 0).toLocaleString()}
                  </div>
                  <span className="text-[10px] text-slate-500">
                    Delivered client orders
                  </span>
                </div>

                <div className="bg-white rounded-xl border border-slate-200/90 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-1">
                    <DollarSign className="w-3.5 h-3.5 text-blue-600" />
                    <span>Avg Gig Price</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 font-headline">
                    ${category.avgPrice || 0}
                  </div>
                  <span className="text-[10px] text-slate-500">
                    Base package average
                  </span>
                </div>

                <div className="bg-white rounded-xl border border-slate-200/90 p-3.5 shadow-2xs">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-medium mb-1">
                    <Layers className="w-3.5 h-3.5 text-amber-600" />
                    <span>Subcategories</span>
                  </div>
                  <div className="text-xl font-black text-slate-900 font-headline">
                    {category.subcategories?.length || 0}
                  </div>
                  <span className="text-[10px] text-slate-500">
                    Taxonomy branches
                  </span>
                </div>
              </div>
            </div>

            {/* Subcategories List */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Subcategories ({category.subcategories?.length || 0})
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {category.subcategories && category.subcategories.length > 0 ? (
                  category.subcategories.map((sub, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-violet-50 hover:text-violet-700 text-slate-700 text-xs font-medium border border-slate-200 transition"
                    >
                      <Tag className="w-3 h-3 text-slate-400" />
                      {sub}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">
                    No subcategories added yet.
                  </span>
                )}
              </div>
            </div>

            {/* Top In-Demand Skills */}
            {category.topSkills && category.topSkills.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Top In-Demand Skills
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {category.topSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 text-[11px] font-bold border border-violet-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Category Meta & Links */}
            <div className="pt-2 border-t border-slate-100 text-xs space-y-2 text-slate-500">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Created Date:
                </span>
                <span className="font-semibold text-slate-800">
                  {category.createdDate}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Marketplace Slug:</span>
                <a
                  href={`#category-${category.slug}`}
                  onClick={(e) => e.preventDefault()}
                  className="font-mono text-violet-600 hover:underline flex items-center gap-1"
                >
                  /{category.slug}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 sm:p-5 border-t border-slate-200/90 bg-slate-50/70 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEdit(category);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs shadow-violet-500/20 transition cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Category</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleStatus(category.id)}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  isActive
                    ? "bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200"
                    : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200"
                }`}
              >
                <Power className="w-3.5 h-3.5" />
                <span>{isActive ? "Deactivate" : "Activate"}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onDelete(category);
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-rose-600 hover:text-rose-700 hover:bg-rose-50 text-xs font-bold transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Category</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
