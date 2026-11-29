"use client";

import { useState } from "react";
import { Download, Filter, RotateCcw, Search, X } from "lucide-react";

export default function AdminClientsFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  dateFilter,
  onDateFilterChange,
  ordersFilter,
  onOrdersFilterChange,
  spendingFilter,
  onSpendingFilterChange,
  sortBy,
  onSortChange,
  onResetFilters,
  onExportCSV,
  totalResults,
}) {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Active filter count
  const activeFiltersCount = [
    statusFilter !== "all",
    dateFilter !== "all",
    ordersFilter !== "all",
    spendingFilter !== "all",
  ].filter(Boolean).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
      {/* Top Toolbar: Search + Quick Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search clients by name, company, email, location, or ID (e.g. CL-2041)..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 text-xs sm:text-sm placeholder:text-slate-400 bg-slate-50/50 hover:bg-white focus:bg-white transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Action Buttons: Filter Toggle, Export, Reset */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Filter Toggle Button */}
          <button
            type="button"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
              showAdvancedFilters || activeFiltersCount > 0
                ? "bg-violet-50 text-violet-700 border-violet-200 shadow-2xs"
                : "border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Filter className="w-3.5 h-3.5 text-violet-600" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-violet-600 text-white text-[10px] font-bold flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Export Button */}
          <button
            type="button"
            onClick={onExportCSV}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-xs font-semibold shadow-2xs transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Reset Filters */}
          {(activeFiltersCount > 0 || searchQuery) && (
            <button
              type="button"
              onClick={onResetFilters}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 text-xs font-semibold transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Advanced Filter Bar */}
      <div
        className={`pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 ${
          showAdvancedFilters ? "block" : "hidden sm:grid"
        }`}
      >
        {/* 1. Account Status */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Account Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 cursor-pointer transition font-medium"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
            <option value="Blocked">Blocked</option>
          </select>
        </div>

        {/* 2. Registration Date */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Registration Date
          </label>
          <select
            value={dateFilter}
            onChange={(e) => onDateFilterChange(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 cursor-pointer transition font-medium"
          >
            <option value="all">All Time</option>
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="thisYear">This Year (2026)</option>
          </select>
        </div>

        {/* 3. Total Orders */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Order Volume
          </label>
          <select
            value={ordersFilter}
            onChange={(e) => onOrdersFilterChange(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 cursor-pointer transition font-medium"
          >
            <option value="all">All Orders</option>
            <option value="1-5">1 – 5 Orders</option>
            <option value="6-20">6 – 20 Orders</option>
            <option value="20+">20+ Orders (High Volume)</option>
          </select>
        </div>

        {/* 4. Spending Range */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Spending Tier
          </label>
          <select
            value={spendingFilter}
            onChange={(e) => onSpendingFilterChange(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 cursor-pointer transition font-medium"
          >
            <option value="all">All Spending</option>
            <option value="under1k">Under $1,000</option>
            <option value="1k-10k">$1,000 – $10,000</option>
            <option value="10k+">$10,000+ (VIP Tier)</option>
          </select>
        </div>

        {/* 5. Sort By */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 cursor-pointer transition font-medium"
          >
            <option value="newest">Newest Joined</option>
            <option value="oldest">Oldest Joined</option>
            <option value="spending">Highest Spending</option>
            <option value="orders">Most Orders</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Active Filter Summary Bar */}
      <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
        <span>
          Showing <span className="font-bold text-slate-900">{totalResults}</span> clients matching criteria
        </span>
        {activeFiltersCount > 0 && (
          <span className="text-[11px] text-violet-700 font-semibold">
            {activeFiltersCount} active {activeFiltersCount === 1 ? "filter" : "filters"} applied
          </span>
        )}
      </div>
    </div>
  );
}
