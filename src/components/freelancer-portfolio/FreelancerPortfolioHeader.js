"use client";

import { Eye, FolderKanban, Plus, Sparkles } from "lucide-react";

export default function FreelancerPortfolioHeader({ onOpenAddProject }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
            My Portfolio
          </h1>
          <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold border border-violet-100 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-violet-600" />
            <span>Showcase & Skills</span>
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
          Showcase your best work and demonstrate your professional skills.
        </p>
      </div>

      <button
        type="button"
        onClick={onOpenAddProject}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all cursor-pointer shrink-0"
      >
        <Plus className="w-4 h-4 stroke-[2.5]" />
        <span>Add New Project</span>
      </button>
    </div>
  );
}
