"use client";

import { MessageSquare, RotateCcw, Star } from "lucide-react";

export default function AdminReviewsEmptyState({
  searchQuery,
  activeTab,
  hasFilters,
  onResetFilters,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-10 sm:p-14 text-center shadow-xs flex flex-col items-center max-w-lg mx-auto">
      <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center mb-4 shadow-xs">
        <Star className="w-8 h-8 fill-amber-400 text-amber-400" />
      </div>

      <h3 className="text-base sm:text-lg font-black text-slate-900 font-headline mb-1">
        No Reviews Found
      </h3>

      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm mb-6">
        {hasFilters || searchQuery || activeTab !== "all"
          ? "No marketplace reviews match your current search terms, rating filter, or moderation tab."
          : "There are currently no reviews recorded on the platform."}
      </p>

      {(hasFilters || searchQuery || activeTab !== "all") && (
        <button
          type="button"
          onClick={onResetFilters}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shadow-xs shadow-violet-500/20 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Search & Filters</span>
        </button>
      )}
    </div>
  );
}
