"use client";

import { useState } from "react";
import {
  FileText,
  Search,
  Calendar,
  Download,
  RefreshCw,
  ChevronDown,
  Sparkles,
} from "lucide-react";

export default function AdminLogsHeader({
  searchQuery = "",
  onSearchChange,
  dateRange = "all",
  onDateRangeChange,
  onExportCsv,
  onRefresh,
  isRefreshing = false,
}) {
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);

  const dateOptions = [
    { id: "all", label: "All Recorded Time" },
    { id: "today", label: "Today" },
    { id: "7d", label: "Last 7 Days" },
    { id: "30d", label: "Last 30 Days" },
  ];

  const activeDateLabel =
    dateOptions.find((d) => d.id === dateRange)?.label || "All Recorded Time";

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
      {/* Title & Subtitle */}
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-xs shadow-violet-500/20">
            <FileText className="w-5 h-5" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
            Admin Activity Logs
          </h1>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-violet-100 text-violet-800 border border-violet-200">
            <Sparkles className="w-3 h-3 text-violet-600" />
            Live Event Stream
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Track and review important administrative actions performed across the marketplace.
        </p>
      </div>

      {/* Controls: Search, Date Filter, Export, Refresh */}
      <div className="flex items-center flex-wrap gap-2.5">
        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search action, admin, target ID..."
            className="w-full text-xs bg-white border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 shadow-2xs"
          />
        </div>

        {/* Date Range Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setDateDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 shadow-2xs transition cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-violet-600" />
            <span>{activeDateLabel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {dateDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setDateDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-1.5 w-44 bg-white border border-slate-200 rounded-2xl shadow-lg z-30 py-1 text-xs">
                {dateOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onDateRangeChange(opt.id);
                      setDateDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 font-medium transition cursor-pointer flex items-center justify-between ${
                      dateRange === opt.id
                        ? "bg-violet-50 text-violet-700 font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {dateRange === opt.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Export CSV Button */}
        <button
          type="button"
          onClick={onExportCsv}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 shadow-2xs transition cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-violet-600" />
          <span>Export Logs</span>
        </button>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh activity logs"
          title="Refresh activity logs"
          className="p-2 rounded-xl text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 shadow-2xs transition cursor-pointer disabled:opacity-50"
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
