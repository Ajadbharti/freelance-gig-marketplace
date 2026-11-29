"use client";

import {
  Download,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";

export default function AdminReviewsFilters({
  searchQuery,
  onSearchChange,
  starRatingFilter,
  onStarRatingFilterChange,
  reportStatusFilter,
  onReportStatusFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  dateRange,
  onDateRangeChange,
  isFiltersOpen,
  onToggleFilters,
  onResetFilters,
  onExportCSV,
  totalResults,
}) {
  const hasActiveFilters =
    searchQuery ||
    starRatingFilter !== "all" ||
    reportStatusFilter !== "all" ||
    categoryFilter !== "all" ||
    dateRange !== "all";

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
      {/* Top Search & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search reviews by keywords, client name, freelancer, or gig title..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 text-xs sm:text-sm placeholder:text-slate-400 bg-slate-50/50 hover:bg-white focus:bg-white transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
          {/* Toggle Filter Button */}
          <button
            type="button"
            onClick={onToggleFilters}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition shadow-2xs cursor-pointer ${
              isFiltersOpen || hasActiveFilters
                ? "bg-violet-50 border-violet-200 text-violet-700"
                : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Filter</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-violet-600" />
            )}
          </button>

          {/* Export Reviews Button */}
          <button
            type="button"
            onClick={onExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shadow-xs shadow-violet-500/20 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export Reviews</span>
          </button>
        </div>
      </div>

      {/* Expanded Filters Drawer */}
      {isFiltersOpen && (
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 animate-in fade-in duration-150">
          {/* 1. Star Rating Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Rating Stars
            </label>
            <select
              value={starRatingFilter}
              onChange={(e) => onStarRatingFilterChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Star Ratings</option>
              <option value="5">5 Stars Only</option>
              <option value="4">4 Stars Only</option>
              <option value="3">3 Stars Only</option>
              <option value="2">2 Stars Only</option>
              <option value="1">1 Star Only</option>
            </select>
          </div>

          {/* 2. Report Status */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Report Status
            </label>
            <select
              value={reportStatusFilter}
              onChange={(e) => onReportStatusFilterChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Moderation States</option>
              <option value="reported">Reported Reviews Only</option>
              <option value="clean">Unflagged Reviews Only</option>
            </select>
          </div>

          {/* 3. Category Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Gig Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => onCategoryFilterChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="Web Development">Web Development</option>
              <option value="Graphics & Design">Graphics & Design</option>
              <option value="Writing & Translation">Writing & Translation</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Programming & Tech">Programming & Tech</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Video & Animation">Video & Animation</option>
              <option value="Data & AI">Data & AI</option>
            </select>
          </div>

          {/* 4. Date Range */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Date Submitted
            </label>
            <select
              value={dateRange}
              onChange={(e) => onDateRangeChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Time</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="this_month">This Month (Nov 2026)</option>
            </select>
          </div>
        </div>
      )}

      {/* Results Summary Row */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
        <span>
          Showing <strong className="text-slate-900">{totalResults}</strong> filtered reviews
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="flex items-center gap-1 text-violet-700 hover:text-violet-900 font-semibold text-xs cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
