"use client";

import { RotateCcw, SearchX, UserX } from "lucide-react";

export default function AdminFreelancersEmptyState({ onResetFilters }) {
  return (
    <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 sm:p-12 text-center shadow-xs">
      <div className="w-14 h-14 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center mx-auto mb-4 border border-violet-100">
        <UserX className="w-7 h-7" />
      </div>

      <h3 className="font-headline font-bold text-slate-900 text-base sm:text-lg mb-1">
        No Freelancers Found
      </h3>

      <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6">
        No specialists match your current search terms, skill filters, or verification status. Try adjusting your parameters or reset filters.
      </p>

      <button
        type="button"
        onClick={onResetFilters}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Reset All Filters</span>
      </button>
    </div>
  );
}
