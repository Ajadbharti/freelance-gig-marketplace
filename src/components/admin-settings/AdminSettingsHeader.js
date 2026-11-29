"use client";

import { Settings, ShieldCheck, AlertTriangle, RotateCcw, Save } from "lucide-react";

export default function AdminSettingsHeader({
  isMaintenanceMode = false,
  isDirty = false,
  onSaveAll,
  onResetAll,
  isSaving = false,
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
      {/* Title & Subtitle */}
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-xs shadow-violet-500/20">
            <Settings className="w-5 h-5" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
            Platform Settings
          </h1>

          {isMaintenanceMode ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300 animate-pulse">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              Maintenance Mode Active
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              System Operational
            </span>
          )}
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Configure marketplace preferences, security, notifications, and platform policies.
        </p>
      </div>

      {/* Global Quick Action Buttons */}
      <div className="flex items-center gap-2.5 self-start lg:self-center">
        {isDirty && (
          <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
            Unsaved Changes
          </span>
        )}

        <button
          type="button"
          onClick={onResetAll}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-2xs transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>

        <button
          type="button"
          onClick={onSaveAll}
          disabled={isSaving}
          className="flex items-center gap-1.5 px-4.5 py-2 rounded-xl text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 shadow-xs shadow-violet-500/25 transition cursor-pointer disabled:opacity-60"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? "Saving Settings..." : "Save All Changes"}</span>
        </button>
      </div>
    </div>
  );
}
