"use client";

import { Filter, RotateCcw, X, ShieldAlert, Check } from "lucide-react";
import { ACTION_TYPES, TARGET_RESOURCES, ADMIN_ACCOUNTS } from "./adminLogsData";

export default function AdminLogsFilters({
  actionType = "All Actions",
  onChangeActionType,
  targetResource = "All Resources",
  onChangeTargetResource,
  resultFilter = "all",
  onChangeResultFilter,
  adminFilter = "all",
  onChangeAdminFilter,
  suspiciousOnly = false,
  onToggleSuspiciousOnly,
  onResetFilters,
  activeFilterCount = 0,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-violet-600" />
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 font-headline">
            Audit Trail Filters
          </h3>
          {activeFilterCount > 0 && (
            <span className="text-[11px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full border border-violet-200">
              {activeFilterCount} active
            </span>
          )}
        </div>

        {/* Quick Suspicious Filter Button & Reset */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSuspiciousOnly}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
              suspiciousOnly
                ? "bg-amber-100 text-amber-900 border-amber-300 shadow-2xs"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <ShieldAlert
              className={`w-3.5 h-3.5 ${
                suspiciousOnly ? "text-amber-700" : "text-slate-400"
              }`}
            />
            <span>Security & Suspicious Only</span>
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              className="flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Dropdown Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {/* Action Type */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Action Type
          </label>
          <select
            value={actionType}
            onChange={(e) => onChangeActionType(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
          >
            {ACTION_TYPES.map((act) => (
              <option key={act} value={act}>
                {act}
              </option>
            ))}
          </select>
        </div>

        {/* Target Resource */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Target Resource
          </label>
          <select
            value={targetResource}
            onChange={(e) => onChangeTargetResource(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
          >
            {TARGET_RESOURCES.map((res) => (
              <option key={res} value={res}>
                {res}
              </option>
            ))}
          </select>
        </div>

        {/* Execution Result */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Execution Result
          </label>
          <select
            value={resultFilter}
            onChange={(e) => onChangeResultFilter(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
          >
            <option value="all">All Results</option>
            <option value="Success">Success (Completed)</option>
            <option value="Failed">Failed / Blocked</option>
          </select>
        </div>

        {/* Admin Account */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Admin Account
          </label>
          <select
            value={adminFilter}
            onChange={(e) => onChangeAdminFilter(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
          >
            {ADMIN_ACCOUNTS.map((adm) => (
              <option key={adm.id} value={adm.id}>
                {adm.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filter Pills */}
      {activeFilterCount > 0 && (
        <div className="flex items-center flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-[11px] font-semibold text-slate-400">
            Active filters:
          </span>

          {actionType !== "All Actions" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-50 text-violet-800 border border-violet-200 font-semibold">
              Action: {actionType}
              <button
                type="button"
                onClick={() => onChangeActionType("All Actions")}
                className="hover:text-violet-900 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {targetResource !== "All Resources" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 font-semibold">
              Resource: {targetResource}
              <button
                type="button"
                onClick={() => onChangeTargetResource("All Resources")}
                className="hover:text-indigo-900 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {resultFilter !== "all" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 font-semibold">
              Result: {resultFilter}
              <button
                type="button"
                onClick={() => onChangeResultFilter("all")}
                className="hover:text-slate-900 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {adminFilter !== "all" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 font-semibold">
              Admin: {ADMIN_ACCOUNTS.find((a) => a.id === adminFilter)?.label}
              <button
                type="button"
                onClick={() => onChangeAdminFilter("all")}
                className="hover:text-sky-900 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {suspiciousOnly && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 border border-amber-300 font-semibold">
              Security Critical Only
              <button
                type="button"
                onClick={onToggleSuspiciousOnly}
                className="hover:text-amber-900 cursor-pointer"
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
