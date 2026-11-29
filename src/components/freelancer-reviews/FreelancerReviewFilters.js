"use client";

import {
  Briefcase,
  ChevronDown,
  Filter,
  RotateCcw,
  Search,
  Star,
} from "lucide-react";
import { FREELANCER_GIGS_FILTER_OPTIONS } from "./freelancerReviewsData";

export default function FreelancerReviewFilters({
  searchQuery,
  onSearchChange,
  starFilter,
  onStarFilterChange,
  gigFilter,
  onGigFilterChange,
  sortBy,
  onSortChange,
  needsReplyOnly,
  onToggleNeedsReply,
  onResetFilters,
  totalResults,
}) {
  const isFiltered =
    Boolean(searchQuery) ||
    starFilter !== null ||
    gigFilter !== "All Gigs" ||
    needsReplyOnly ||
    sortBy !== "newest";

  const starOptions = [
    { label: "All Ratings", value: null },
    { label: "5 Stars", value: 5 },
    { label: "4 Stars", value: 4 },
    { label: "3 Stars", value: 3 },
    { label: "2 Stars", value: 2 },
    { label: "1 Star", value: 1 },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs space-y-4">
      {/* Top Search & Reset Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by client name, gig title, or keywords..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Right Sort & Needs Reply Toggle */}
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          {/* Needs reply toggle button */}
          <button
            type="button"
            onClick={onToggleNeedsReply}
            className={`px-3 py-2 rounded-2xl text-xs font-semibold border transition cursor-pointer flex items-center gap-1.5 ${
              needsReplyOnly
                ? "bg-violet-600 border-violet-600 text-white shadow-2xs"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span>Needs Reply</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="appearance-none pl-3.5 pr-8 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-500/10 transition cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Reset Filters button */}
          {isFiltered && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-3 py-2 rounded-2xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition flex items-center gap-1 cursor-pointer"
              title="Reset all filters"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Row: Rating Pills & Gig Selector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3 border-t border-slate-100">
        {/* Rating Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
          <span className="text-xs font-bold text-slate-400 mr-1 flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            Rating:
          </span>

          {starOptions.map((opt) => {
            const isSelected = starFilter === opt.value;
            return (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => onStarFilterChange(isSelected ? null : opt.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 cursor-pointer flex items-center gap-1 ${
                  isSelected
                    ? "bg-violet-600 text-white shadow-2xs"
                    : "bg-slate-100/90 text-slate-600 hover:bg-slate-200/80"
                }`}
              >
                {opt.value !== null && (
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                )}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Gig Filter Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Briefcase className="w-3.5 h-3.5" />
            Gig:
          </span>
          <div className="relative max-w-xs sm:max-w-sm">
            <select
              value={gigFilter}
              onChange={(e) => onGigFilterChange(e.target.value)}
              className="appearance-none pl-3 pr-8 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-100 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-500/10 transition cursor-pointer truncate"
            >
              {FREELANCER_GIGS_FILTER_OPTIONS.map((gig) => (
                <option key={gig} value={gig}>
                  {gig}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
