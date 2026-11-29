"use client";

import { X, RotateCcw, Filter, Check } from "lucide-react";
import { CATEGORIES_LIST, USER_ROLES_LIST, ORDER_STATUSES_LIST } from "./analyticsData";

export default function AdminAnalyticsFilters({
  isOpen = false,
  selectedCategory = "All Categories",
  onChangeCategory,
  selectedRole = "all",
  onChangeRole,
  selectedStatus = "all",
  onChangeStatus,
  onResetFilters,
  activeFilterCount = 0,
}) {
  if (!isOpen) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs animate-in fade-in slide-in-from-top-2 duration-200 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-violet-600" />
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 font-headline">
            Granular Analytics Filters
          </h3>
          {activeFilterCount > 0 && (
            <span className="text-[11px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full border border-violet-200">
              {activeFilterCount} active
            </span>
          )}
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="flex items-center gap-1.5 text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Category Filter */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Gig Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onChangeCategory(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
          >
            {CATEGORIES_LIST.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* User Role Filter */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            User Role Demographics
          </label>
          <select
            value={selectedRole}
            onChange={(e) => onChangeRole(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
          >
            {USER_ROLES_LIST.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        {/* Order Status Filter */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Order Fulfillment Status
          </label>
          <select
            value={selectedStatus}
            onChange={(e) => onChangeStatus(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
          >
            {ORDER_STATUSES_LIST.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filter Pills */}
      {activeFilterCount > 0 && (
        <div className="flex items-center flex-wrap gap-2 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-semibold text-slate-400">
            Active filters:
          </span>

          {selectedCategory !== "All Categories" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-50 text-violet-800 border border-violet-200 text-xs font-semibold">
              Category: {selectedCategory}
              <button
                type="button"
                onClick={() => onChangeCategory("All Categories")}
                className="hover:text-violet-900 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedRole !== "all" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-semibold">
              Role: {USER_ROLES_LIST.find((r) => r.id === selectedRole)?.label}
              <button
                type="button"
                onClick={() => onChangeRole("all")}
                className="hover:text-indigo-900 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedStatus !== "all" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold">
              Status: {ORDER_STATUSES_LIST.find((s) => s.id === selectedStatus)?.label}
              <button
                type="button"
                onClick={() => onChangeStatus("all")}
                className="hover:text-blue-900 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
