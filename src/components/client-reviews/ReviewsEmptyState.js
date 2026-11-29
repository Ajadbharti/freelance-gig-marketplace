"use client";

import Link from "next/link";
import { ArrowRight, RotateCcw, Sparkles, Star } from "lucide-react";

export default function ReviewsEmptyState({
  isFiltered = false,
  onResetFilters,
}) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-12 sm:p-16 text-center shadow-xs space-y-5 max-w-2xl mx-auto my-6">
      {/* Star Icon Circle */}
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-50 text-amber-500 border border-amber-200 shadow-sm">
        <Star className="w-8 h-8 fill-amber-400 text-amber-400" />
      </div>

      {/* Headings */}
      <div className="space-y-2">
        <h3 className="font-headline text-xl sm:text-2xl font-bold text-slate-900">
          {isFiltered ? "No Matching Reviews Found" : "No Reviews Yet"}
        </h3>
        <p className="font-sans text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          {isFiltered
            ? "We couldn't find any reviews matching your search query or rating filter. Try resetting filters or using different keywords."
            : "You haven't submitted any reviews yet. Complete freelance orders to share feedback and help other clients find top talent."}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        {isFiltered ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        ) : null}

        <Link
          href="/orders"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-sans text-xs sm:text-sm font-semibold shadow-lg shadow-violet-500/25 hover:from-violet-700 hover:to-indigo-700 transition"
        >
          <span>View Completed Orders</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
