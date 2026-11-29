"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Filter,
  RefreshCw,
  RotateCcw,
  Search,
  X,
  XCircle,
} from "lucide-react";

export default function AdminApprovalsTabs({
  activeTab,
  onTabChange,
  tabCounts,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  onRefresh,
  isRefreshing,
}) {
  const [showFilters, setShowFilters] = useState(false);

  const tabs = [
    {
      id: "Pending",
      label: "Pending Review",
      icon: Clock,
      count: tabCounts.pending,
      activeColor: "bg-amber-600 text-white shadow-xs",
      badgeColor: "bg-amber-100 text-amber-800",
      activeBadgeColor: "bg-white/20 text-white",
    },
    {
      id: "Approved",
      label: "Approved",
      icon: CheckCircle2,
      count: tabCounts.approved,
      activeColor: "bg-emerald-600 text-white shadow-xs",
      badgeColor: "bg-emerald-100 text-emerald-800",
      activeBadgeColor: "bg-white/20 text-white",
    },
    {
      id: "Rejected",
      label: "Rejected",
      icon: XCircle,
      count: tabCounts.rejected,
      activeColor: "bg-rose-600 text-white shadow-xs",
      badgeColor: "bg-rose-100 text-rose-800",
      activeBadgeColor: "bg-white/20 text-white",
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
      {/* Top Row: Tabs + Search & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Approval Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-2xl shrink-0 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 ${
                  isActive
                    ? tab.activeColor
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                    isActive ? tab.activeBadgeColor : tab.badgeColor
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Tool Buttons */}
        <div className="flex items-center gap-2 flex-1 max-w-xl">
          {/* Search Input */}
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search submissions by title, freelancer, category, or ID..."
              className="w-full pl-10 pr-9 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 text-xs sm:text-sm placeholder:text-slate-400 bg-slate-50/50 hover:bg-white focus:bg-white transition"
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

          {/* Refresh Button */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition shadow-2xs cursor-pointer shrink-0"
            title="Refresh queue"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-violet-600 ${
                isRefreshing ? "animate-spin" : ""
              }`}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          {/* Filter Toggle Button */}
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer shrink-0 ${
              showFilters || categoryFilter !== "all"
                ? "bg-violet-50 text-violet-700 border-violet-200 shadow-2xs"
                : "border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Filter className="w-3.5 h-3.5 text-violet-600" />
            <span className="hidden sm:inline">Filter</span>
          </button>
        </div>
      </div>

      {/* Advanced Filter Row (if toggled) */}
      {showFilters && (
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-600">Category Filter:</span>
            <select
              value={categoryFilter}
              onChange={(e) => onCategoryFilterChange(e.target.value)}
              className="py-1.5 px-3 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/50 hover:bg-white focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 cursor-pointer transition font-medium"
            >
              <option value="all">All Categories</option>
              <option value="Web Development">Web Development</option>
              <option value="AI & Machine Learning">AI & Machine Learning</option>
              <option value="Mobile Development">Mobile Development</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="DevOps & Cloud">DevOps & Cloud</option>
              <option value="Data & Scraping">Data & Scraping</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          {categoryFilter !== "all" && (
            <button
              type="button"
              onClick={() => onCategoryFilterChange("all")}
              className="text-xs text-rose-600 font-semibold hover:underline cursor-pointer"
            >
              Reset Category
            </button>
          )}
        </div>
      )}
    </div>
  );
}
