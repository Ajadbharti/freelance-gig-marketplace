"use client";

import { useState } from "react";
import {
  Calendar,
  ChevronDown,
  Download,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

export default function AdminOrdersFilters({
  searchQuery,
  onSearchChange,
  dateRange,
  onDateRangeChange,
  paymentStatus,
  onPaymentStatusChange,
  priceRange,
  onPriceRangeChange,
  categoryFilter,
  onCategoryFilterChange,
  isFiltersOpen,
  onToggleFilters,
  onResetFilters,
  onExportCSV,
  totalResults,
}) {
  const hasActiveFilters =
    searchQuery ||
    dateRange !== "all" ||
    paymentStatus !== "all" ||
    priceRange !== "all" ||
    categoryFilter !== "all";

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
      {/* Top Search & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by Order ID, Client, Freelancer, or Gig title..."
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

        {/* Action Buttons */}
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

          {/* Export Orders Button */}
          <button
            type="button"
            onClick={onExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition shadow-2xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Export Orders</span>
          </button>
        </div>
      </div>

      {/* Expanded Filters Drawer / Panel */}
      {isFiltersOpen && (
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 animate-in fade-in duration-150">
          {/* 1. Date Range */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Date Range
            </label>
            <select
              value={dateRange}
              onChange={(e) => onDateRangeChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="this_month">This Month (Nov 2026)</option>
            </select>
          </div>

          {/* 2. Payment Status */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Payment Status
            </label>
            <select
              value={paymentStatus}
              onChange={(e) => onPaymentStatusChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Payment Statuses</option>
              <option value="In Escrow">In Escrow (Secured)</option>
              <option value="Released">Released to Freelancer</option>
              <option value="Refunded">Refunded to Client</option>
            </select>
          </div>

          {/* 3. Price Range */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Price Range
            </label>
            <select
              value={priceRange}
              onChange={(e) => onPriceRangeChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Order Amounts</option>
              <option value="under100">Under $100</option>
              <option value="100to500">$100 - $500</option>
              <option value="500to1000">$500 - $1,000</option>
              <option value="over1000">Over $1,000</option>
            </select>
          </div>

          {/* 4. Category Filter */}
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
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Video & Animation">Video & Animation</option>
              <option value="Data & AI">Data & AI</option>
              <option value="Programming & Tech">Programming & Tech</option>
              <option value="Cybersecurity">Cybersecurity</option>
            </select>
          </div>
        </div>
      )}

      {/* Results Summary & Clear Row */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
        <span>
          Showing <strong className="text-slate-900">{totalResults}</strong> filtered orders
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="flex items-center gap-1 text-violet-700 hover:text-violet-900 font-semibold text-xs cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
