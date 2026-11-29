"use client";

import Link from "next/link";
import {
  ExternalLink,
  FolderKanban,
  PenSquare,
  Plus,
  Sparkles,
} from "lucide-react";

export default function PortfolioManagementSection({ projects = [] }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-violet-600" />
            <span>Portfolio Management</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage your project case studies, live demos, and technical work samples.
          </p>
        </div>

        <Link
          href={`/dashboard/freelancer/portfolio`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shadow-xs hover:shadow-sm self-start sm:self-center cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </Link>
      </div>

      {/* Compact Portfolio Grid Preview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((proj) => {
          const isPublished = proj.status === "Published";
          return (
            <div
              key={proj.id}
              className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-violet-200 hover:bg-slate-50 transition flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={proj.thumbnail}
                  alt={proj.title}
                  className="w-14 h-14 rounded-xl object-cover shrink-0 ring-1 ring-slate-200"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span
                      className={`px-2 py-0.2 rounded-full text-[10px] font-bold border ${
                        isPublished
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
                          : "bg-amber-50 text-amber-700 border-amber-200/70"
                      }`}
                    >
                      {proj.status}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium truncate">
                      {proj.category}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1 group-hover:text-violet-700 transition">
                    {proj.title}
                  </h4>
                </div>
              </div>

              {/* Edit Action Button */}
              <Link
                href={`/dashboard/freelancer/portfolio`}
                className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:text-violet-700 hover:bg-white hover:border-violet-200 transition shrink-0 shadow-2xs"
                title="Edit project in Portfolio Manager"
              >
                <PenSquare className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Bottom Link To Portfolio Manager */}
      <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
        <span>Showing {projects.length} featured portfolio entries.</span>
        <Link
          href={`/dashboard/freelancer/portfolio`}
          className="inline-flex items-center gap-1 font-bold text-violet-600 hover:text-violet-800 transition"
        >
          <span>Open Full Portfolio Studio</span>
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
