"use client";

import { RotateCcw, UserX } from "lucide-react";

export default function AdminUsersEmptyState({ onResetFilters }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-10 sm:p-14 text-center shadow-xs flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 shadow-sm">
        <UserX className="w-8 h-8 sm:w-10 sm:h-10 stroke-[1.75]" />
      </div>

      <div className="max-w-md space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-headline">
          No Users Found
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          No users match your current search keywords, role selection, or status filters. Try clearing or expanding your criteria.
        </p>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs hover:shadow-sm transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      </div>
    </div>
  );
}
