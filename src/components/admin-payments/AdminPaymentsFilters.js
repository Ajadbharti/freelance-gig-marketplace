"use client";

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

export default function AdminPaymentsFilters({
  searchQuery,
  onSearchChange,
  dateRange,
  onDateRangeChange,
  paymentMethodFilter,
  onPaymentMethodFilterChange,
  amountRange,
  onAmountRangeChange,
  isFiltersOpen,
  onToggleFilters,
  onResetFilters,
  onExportCSV,
  totalResults,
}) {
  const hasActiveFilters =
    searchQuery ||
    dateRange !== "all" ||
    paymentMethodFilter !== "all" ||
    amountRange !== "all";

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
            placeholder="Search by Transaction ID, Order ID, Client, or Freelancer..."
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

        {/* Date Range Quick Selector + Action Buttons */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
          {/* Quick Date Range */}
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 text-xs text-slate-700">
            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <select
              value={dateRange}
              onChange={(e) => onDateRangeChange(e.target.value)}
              className="bg-transparent border-none text-xs font-semibold focus:outline-hidden cursor-pointer"
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="this_month">This Month</option>
            </select>
          </div>

          {/* Toggle More Filters */}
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

          {/* Export Transactions Button */}
          <button
            type="button"
            onClick={onExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shadow-xs shadow-violet-500/20 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export Transactions</span>
          </button>
        </div>
      </div>

      {/* Expanded Filters Drawer */}
      {isFiltersOpen && (
        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-in fade-in duration-150">
          {/* 1. Payment Method Filter */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Payment Method / Gateway
            </label>
            <select
              value={paymentMethodFilter}
              onChange={(e) => onPaymentMethodFilterChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Payment Methods</option>
              <option value="Stripe">Stripe (Credit / Debit Cards)</option>
              <option value="PayPal">PayPal Express</option>
              <option value="Apple Pay">Apple Pay</option>
              <option value="Bank Wire">Bank Wire / ACH</option>
            </select>
          </div>

          {/* 2. Amount Range */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Transaction Amount
            </label>
            <select
              value={amountRange}
              onChange={(e) => onAmountRangeChange(e.target.value)}
              className="w-full py-2 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition font-medium cursor-pointer"
            >
              <option value="all">All Transaction Amounts</option>
              <option value="under100">Under $100</option>
              <option value="100to500">$100 - $500</option>
              <option value="500to1000">$500 - $1,000</option>
              <option value="over1000">Over $1,000</option>
            </select>
          </div>

          {/* 3. Reset Action */}
          <div className="flex items-end">
            <button
              type="button"
              onClick={onResetFilters}
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span>Reset All Filters</span>
            </button>
          </div>
        </div>
      )}

      {/* Summary Row */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
        <span>
          Showing <strong className="text-slate-900">{totalResults}</strong> simulated payment records
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="flex items-center gap-1 text-violet-700 hover:text-violet-900 font-semibold text-xs cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
