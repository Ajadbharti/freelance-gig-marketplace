"use client";

import { Table, ListTree } from "lucide-react";

export default function AdminLogsViewModeToggle({
  viewMode = "table", // 'table' | 'timeline'
  onChangeViewMode,
  totalResults = 0,
}) {
  return (
    <div className="flex items-center justify-between gap-4 pb-1">
      <div className="text-xs font-semibold text-slate-500">
        Showing <span className="text-slate-900 font-bold">{totalResults}</span> recorded audit events
      </div>

      {/* Toggle Buttons */}
      <div className="flex items-center p-1 bg-slate-100/90 rounded-xl">
        <button
          type="button"
          onClick={() => onChangeViewMode("table")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
            viewMode === "table"
              ? "bg-white text-slate-900 shadow-2xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Table className="w-3.5 h-3.5 text-violet-600" />
          <span>Table View</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeViewMode("timeline")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
            viewMode === "timeline"
              ? "bg-white text-slate-900 shadow-2xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <ListTree className="w-3.5 h-3.5 text-violet-600" />
          <span>Timeline View</span>
        </button>
      </div>
    </div>
  );
}
