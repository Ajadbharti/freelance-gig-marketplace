"use client";

import { AlertTriangle, Eye, ShieldAlert, Clock, Save, RotateCcw } from "lucide-react";

export default function AdminMaintenanceSettings({
  data,
  onChange,
  onSave,
  onReset,
  onOpenPreview,
  onRequestToggleMaintenance,
  isSaving = false,
}) {
  const isMaintenanceActive = Boolean(data.isMaintenanceMode);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200 shadow-2xs">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            Maintenance Mode & Outage Gates
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Temporarily restrict public storefront and checkout access during critical database upgrades or infrastructure migrations.
        </p>
      </div>

      <div className="space-y-6">
        {/* Master Maintenance Switch Card */}
        <div
          className={`p-5 rounded-2xl border transition-all ${
            isMaintenanceActive
              ? "bg-amber-50/80 border-amber-300 ring-2 ring-amber-500/10"
              : "bg-slate-50/70 border-slate-200/80"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-sm font-headline">
                  Platform-Wide Maintenance Mode
                </span>
                {isMaintenanceActive ? (
                  <span className="bg-amber-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full animate-pulse">
                    Currently Active
                  </span>
                ) : (
                  <span className="bg-slate-200 text-slate-700 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    Standby (Inactive)
                  </span>
                )}
              </div>
              <p className="text-slate-600 text-xs mt-1 leading-relaxed max-w-xl">
                When enabled, clients and freelancers navigating to GigMarket will be presented with the official branded maintenance page. Super Admins retain full authenticated access to this management portal.
              </p>
            </div>

            <button
              type="button"
              onClick={onRequestToggleMaintenance}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 border ${
                isMaintenanceActive
                  ? "bg-amber-600 text-white border-amber-600 hover:bg-amber-700 shadow-xs"
                  : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
              }`}
            >
              {isMaintenanceActive ? "Disable Maintenance Mode" : "Enable Maintenance Mode"}
            </button>
          </div>
        </div>

        {/* Maintenance Message */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5">
            Public Maintenance Announcement Message
          </label>
          <textarea
            rows={4}
            value={data.maintenanceMessage || ""}
            onChange={(e) => onChange("maintenanceMessage", e.target.value)}
            placeholder="GigMarket is undergoing scheduled platform maintenance..."
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 leading-relaxed font-sans"
          />
          <span className="text-[11px] text-slate-400 mt-1 block">
            This message will be rendered prominently to all visiting users on the splash screen.
          </span>
        </div>

        {/* Expected Return Time */}
        <div className="max-w-md">
          <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-violet-600" />
            <span>Estimated Resumption Timeframe</span>
          </label>
          <input
            type="text"
            value={data.expectedReturnTime || ""}
            onChange={(e) => onChange("expectedReturnTime", e.target.value)}
            placeholder="e.g. Approximately 45 minutes (11:00 AM PST)"
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
          />
        </div>

        {/* Preview Maintenance Page Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={onOpenPreview}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 text-xs font-bold transition shadow-2xs cursor-pointer"
          >
            <Eye className="w-4 h-4 text-violet-600" />
            <span>Preview Client Maintenance Screen</span>
          </button>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Section</span>
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 shadow-xs shadow-violet-500/20 transition cursor-pointer disabled:opacity-60"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? "Saving..." : "Save Maintenance Configuration"}</span>
        </button>
      </div>
    </div>
  );
}
