"use client";

import { Users, ShieldCheck, UserX, Key, ShieldAlert, Lock, Save, RotateCcw } from "lucide-react";

export default function AdminUserAccountSettings({
  data,
  onChange,
  onSave,
  onReset,
  isSaving = false,
}) {
  const admin = data.adminAccountInfo || {};

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
            <Users className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            User Verification, Account Policies & Admin Credentials
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Configure identity verification checkpoints, automatic violation suspension thresholds, password complexity rules, and view root admin identity.
        </p>
      </div>

      <div className="space-y-6">
        {/* Verification Checkpoint Toggles */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-2">
            Identity & Account Verification Requirements
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Email Verification */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex items-start justify-between gap-3">
              <div>
                <span className="font-bold text-slate-900 text-xs block">
                  Mandatory Email Verification
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  Users must verify email before placing or accepting orders.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-0.5">
                <input
                  type="checkbox"
                  checked={data.requireEmailVerification}
                  onChange={(e) => onChange("requireEmailVerification", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-600"></div>
              </label>
            </div>

            {/* Government ID for Top Rated */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex items-start justify-between gap-3">
              <div>
                <span className="font-bold text-slate-900 text-xs block">
                  Gov ID for Top Rated Tier
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  Require verified passport or license for top badge status.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-0.5">
                <input
                  type="checkbox"
                  checked={data.requireIdForTopRated}
                  onChange={(e) => onChange("requireIdForTopRated", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-600"></div>
              </label>
            </div>

            {/* Phone Verification */}
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex items-start justify-between gap-3">
              <div>
                <span className="font-bold text-slate-900 text-xs block">
                  SMS Phone Verification
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  Optional two-step phone binding on high-value orders.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-0.5">
                <input
                  type="checkbox"
                  checked={data.requirePhoneVerification}
                  onChange={(e) => onChange("requirePhoneVerification", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Suspension & Violation Thresholds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <UserX className="w-3.5 h-3.5 text-amber-600" />
              <span>Consecutive Cancellations Flag Threshold</span>
            </label>
            <input
              type="number"
              min={1}
              max={10}
              value={data.suspensionThresholdCancellations || 3}
              onChange={(e) =>
                onChange("suspensionThresholdCancellations", parseInt(e.target.value) || 3)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Accounts exceeding this count are flagged for manual admin probation.
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
              <span>Reported Violations Review Threshold</span>
            </label>
            <input
              type="number"
              min={1}
              max={5}
              value={data.suspensionThresholdReports || 2}
              onChange={(e) =>
                onChange("suspensionThresholdReports", parseInt(e.target.value) || 2)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Triggers automatic temporary freeze on new withdrawals pending audit.
            </span>
          </div>
        </div>

        {/* Read-Only Super Admin Account Card */}
        <div className="p-5 rounded-2xl bg-slate-900 text-white shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-violet-400" />
              <span className="font-bold text-xs uppercase tracking-wider text-slate-300">
                Active Super Administrator Profile (Read-Only)
              </span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
              Root Authority
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-slate-400 text-[10px] block">Full Name</span>
              <span className="font-bold text-white text-sm">{admin.name || "Alex Sterling"}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block">Admin Email</span>
              <span className="font-mono text-slate-200">{admin.email || "superadmin@gigmarket.com"}</span>
            </div>
            <div>
              <span className="text-slate-400 text-[10px] block">2FA Status</span>
              <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Hardware Token / TOTP Active
              </span>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-800">
            Last logged in: {admin.lastLogin || "Today"}
          </div>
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
          <span>{isSaving ? "Saving..." : "Save User Policies"}</span>
        </button>
      </div>
    </div>
  );
}
