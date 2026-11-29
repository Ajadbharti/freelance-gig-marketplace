"use client";

import { FileText, RotateCcw } from "lucide-react";

export default function AdminLogsEmptyState({ onReset }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-12 text-center shadow-2xs space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-violet-50 text-violet-600 border border-violet-100 flex items-center justify-center mx-auto shadow-2xs">
        <FileText className="w-7 h-7" />
      </div>
      <div>
        <h3 className="text-base font-bold text-slate-900 font-headline">
          No Activity Logs Found
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
          No audit entries matched your active search query or filter parameters.
        </p>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200 transition cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Reset Filter Criteria</span>
      </button>
    </div>
  );
}
