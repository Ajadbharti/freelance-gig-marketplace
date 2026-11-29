"use client";

import { ChevronDown, Filter, RotateCcw, Search, Star } from "lucide-react";

export const RATING_FILTER_OPTIONS = [
  { value: "all", label: "All Ratings" },
  { value: "5", label: "5 Stars (Exceptional)" },
  { value: "4", label: "4 Stars (Very Good)" },
  { value: "3", label: "3 Stars (Average)" },
  { value: "2", label: "2 Stars (Below Expectations)" },
  { value: "1", label: "1 Star (Poor)" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
];

export default function ReviewFilters({
  searchQuery,
  onSearchChange,
  statusTab,
  onStatusTabChange,
  ratingFilter,
  onRatingChange,
  sortBy,
  onSortChange,
  onResetFilters,
  publishedCount = 4,
  pendingCount = 2,
  totalResults = 6,
}) {
  const isFiltered =
    searchQuery.trim() !== "" ||
    statusTab !== "all" ||
    ratingFilter !== "all" ||
    sortBy !== "newest";

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs space-y-4">
      {/* Top Filter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
        
        {/* 1. Search Input (5 Cols on Desktop) */}
        <div className="lg:col-span-5 relative">
          <div className="relative flex items-center rounded-2xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition-all">
            <Search className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by gig title or freelancer name..."
              className="w-full bg-transparent px-2.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="pr-3 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 2. Rating Dropdown Filter (3 Cols) */}
        <div className="lg:col-span-4 relative">
          <div className="relative flex items-center rounded-2xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition-all">
            <Star className="w-4 h-4 text-amber-500 ml-3.5 shrink-0" />
            <select
              value={ratingFilter}
              onChange={(e) => onRatingChange(e.target.value)}
              className="w-full bg-transparent px-2.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none appearance-none cursor-pointer font-medium"
            >
              {RATING_FILTER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3 text-slate-400">
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* 3. Sort Order Dropdown (3 Cols) */}
        <div className="lg:col-span-3 relative">
          <div className="relative flex items-center rounded-2xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition-all">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full bg-transparent px-3 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none appearance-none cursor-pointer font-medium"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3 text-slate-400">
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
        </div>

      </div>

      {/* Review Status Tabs & Result Counter */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
        
        {/* Status Tabs: All, Published, Pending */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStatusTabChange("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              statusTab === "all"
                ? "bg-violet-600 text-white shadow-2xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            All Items ({publishedCount + pendingCount})
          </button>

          <button
            type="button"
            onClick={() => onStatusTabChange("published")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              statusTab === "published"
                ? "bg-violet-600 text-white shadow-2xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            Published Reviews ({publishedCount})
          </button>

          <button
            type="button"
            onClick={() => onStatusTabChange("pending")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              statusTab === "pending"
                ? "bg-violet-600 text-white shadow-2xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            <span>Pending Reviews</span>
            {pendingCount > 0 && (
              <span className="h-4 min-w-[16px] px-1 rounded-full bg-amber-500 text-white text-[10px] font-mono font-bold flex items-center justify-center">
                {pendingCount}
              </span>
            )}
          </button>
        </div>

        {/* Reset Filter Action */}
        {isFiltered && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        )}

      </div>
    </div>
  );
}
