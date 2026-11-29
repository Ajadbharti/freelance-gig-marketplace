"use client";

import { FolderSearch, Plus, RotateCcw } from "lucide-react";

export default function AdminCategoriesEmptyState({
  searchQuery,
  statusFilter,
  onResetFilters,
  onAddNewCategory,
}) {
  const hasActiveFilters = Boolean(searchQuery) || statusFilter !== "all";

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-10 sm:p-14 text-center shadow-xs flex flex-col items-center max-w-lg mx-auto">
      <div className="w-16 h-16 rounded-2xl bg-violet-50 text-violet-600 border border-violet-100 flex items-center justify-center mb-4 shadow-xs">
        <FolderSearch className="w-8 h-8" />
      </div>

      <h3 className="text-base sm:text-lg font-black text-slate-900 font-headline mb-1">
        No Categories Found
      </h3>

      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm mb-6">
        {hasActiveFilters
          ? "No marketplace categories match your current search criteria or status filter. Try clearing your filters."
          : "There are currently no categories in the marketplace taxonomy. Add your first category to get started."}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition shadow-2xs cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset Search & Filters</span>
          </button>
        )}

        <button
          type="button"
          onClick={onAddNewCategory}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shadow-xs shadow-violet-500/20 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Category</span>
        </button>
      </div>
    </div>
  );
}
