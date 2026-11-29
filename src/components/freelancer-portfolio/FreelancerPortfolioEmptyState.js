"use client";

import { FolderKanban, Plus, RotateCcw, Sparkles } from "lucide-react";

export default function FreelancerPortfolioEmptyState({
  isFiltered,
  onResetFilters,
  onOpenAddProject,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-10 sm:p-14 text-center shadow-xs flex flex-col items-center justify-center space-y-4">
      {/* Icon Illustration */}
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 shadow-sm">
          <FolderKanban className="w-8 h-8 sm:w-10 sm:h-10 stroke-[1.75]" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-2xs">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="max-w-md space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-headline">
          {isFiltered ? "No Matching Projects Found" : "Your Portfolio Is Empty"}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          {isFiltered
            ? "No projects match your current search, category, skill, or status filter. Try clearing your filters."
            : "Showcase your past work, open-source repositories, and client case studies to attract higher-paying freelance clients."}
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
          <button
            type="button"
            onClick={onOpenAddProject}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Your First Project</span>
          </button>
        )}
      </div>
    </div>
  );
}
