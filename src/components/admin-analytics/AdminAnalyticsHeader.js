"use client";

import { useState } from "react";
import {
  Calendar,
  ChevronDown,
  Download,
  Filter,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { DATE_PRESETS } from "./analyticsData";

export default function AdminAnalyticsHeader({
  datePreset = "30d",
  onSelectDatePreset,
  customRangeLabel = "",
  onOpenCustomDateModal,
  onOpenExportModal,
  onRefresh,
  isRefreshing = false,
  showFilters = false,
  onToggleFilters,
  activeFilterCount = 0,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const currentPresetObj = DATE_PRESETS.find((p) => p.id === datePreset) || DATE_PRESETS[1];
  const displayLabel = datePreset === "custom" && customRangeLabel
    ? customRangeLabel
    : currentPresetObj.label;

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
      {/* Title & Subtitle */}
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
            Reports & Analytics
          </h1>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-violet-100 text-violet-800 border border-violet-200">
            <Sparkles className="w-3 h-3 text-violet-600" />
            Live Telemetry
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Track marketplace performance, user activity, orders, revenue, and platform growth.
        </p>
      </div>

      {/* Control Actions: Date Range, Filters, Export, Refresh */}
      <div className="flex items-center flex-wrap gap-2.5">
        {/* Date Range Selector Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-2xs transition cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-violet-600" />
            <span>{displayLabel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {dropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-1.5 w-48 bg-white border border-slate-200 rounded-2xl shadow-lg z-30 py-1 text-xs">
                {DATE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      if (preset.id === "custom") {
                        onOpenCustomDateModal();
                      } else {
                        onSelectDatePreset(preset.id);
                      }
                    }}
                    className={`w-full text-left px-3.5 py-2 font-medium transition cursor-pointer flex items-center justify-between ${
                      datePreset === preset.id
                        ? "bg-violet-50 text-violet-700 font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span>{preset.label}</span>
                    {datePreset === preset.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Filter Toggle Button */}
        <button
          type="button"
          onClick={onToggleFilters}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer shadow-2xs ${
            showFilters || activeFilterCount > 0
              ? "bg-violet-50 text-violet-800 border-violet-300"
              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Filter className="w-3.5 h-3.5 text-violet-600" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-violet-600 text-white text-[10px] flex items-center justify-center font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Export Report Button */}
        <button
          type="button"
          onClick={onOpenExportModal}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-2xs transition cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-violet-600" />
          <span>Export Report</span>
        </button>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh telemetry data"
          className="p-2 rounded-xl text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-2xs transition cursor-pointer disabled:opacity-50"
          title="Refresh telemetry data"
        >
          <RefreshCw
            className={`w-4 h-4 text-slate-600 ${
              isRefreshing ? "animate-spin text-violet-600" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
}
