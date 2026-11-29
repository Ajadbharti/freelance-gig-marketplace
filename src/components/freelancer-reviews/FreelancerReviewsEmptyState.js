"use client";

import { MessageSquare, RotateCcw, ShieldCheck, Star } from "lucide-react";

export default function FreelancerReviewsEmptyState({
  isFiltered,
  onResetFilters,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-10 sm:p-14 text-center shadow-xs flex flex-col items-center justify-center space-y-4">
      {/* Icon illustration container */}
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 shadow-sm">
          <Star className="w-8 h-8 sm:w-10 sm:h-10 fill-amber-400 text-amber-400 stroke-amber-500" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-2xs">
          <MessageSquare className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="max-w-md space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-headline">
          {isFiltered ? "No Matching Reviews Found" : "No Reviews Yet"}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          {isFiltered
            ? "No reviews match your current search, rating, or gig filter criteria. Try adjusting or clearing your filters."
            : "Client reviews and rating badges will appear here once eligible completed orders are finalized and feedback is shared."}
        </p>
      </div>

      <div className="pt-2">
        {isFiltered ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs hover:shadow-sm transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Only eligible completed orders can generate reviews</span>
          </div>
        )}
      </div>
    </div>
  );
}
