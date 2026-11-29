"use client";

import { Shield, Lock, Key, Clock, ShieldCheck, AlertOctagon, Save, RotateCcw } from "lucide-react";

export default function AdminSecuritySettings({
  data,
  onChange,
  onSave,
  onReset,
  isSaving = false,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
            <Shield className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            Session Security, Rate Limiting & Admin Access Controls
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Harden administrator authentication, session idle timeouts, brute-force lockout thresholds, and audit logging.
        </p>
      </div>

      <div className="space-y-6">
        {/* Strict Security Policy Notice */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-white flex items-start gap-3.5 shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs uppercase tracking-wider text-violet-300">
                Zero-Trust Credential Architecture
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              In accordance with strict security standards, admin passwords, database connection strings, JWT signing keys, and third-party API credentials are securely stored in server-side encrypted vault environments and are never rendered or transmitted across client browser sessions.
            </p>
          </div>
        </div>

        {/* Session Timeout & Login Attempts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Admin Session Inactivity Timeout */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-violet-600" />
              <span>Admin Inactivity Session Timeout</span>
            </label>
            <select
              value={data.sessionTimeoutMinutes || 60}
              onChange={(e) =>
                onChange("sessionTimeoutMinutes", parseInt(e.target.value) || 60)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
            >
              <option value={15}>15 Minutes of Inactivity</option>
              <option value={30}>30 Minutes of Inactivity</option>
              <option value={60}>60 Minutes (1 Hour - Recommended)</option>
              <option value={240}>4 Hours</option>
              <option value={480}>8 Hours (End of Business Day)</option>
            </select>
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Auto-locks the admin dashboard when no mouse or keyboard events are registered.
            </span>
          </div>

          {/* Max Failed Login Attempts */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <AlertOctagon className="w-3.5 h-3.5 text-amber-600" />
              <span>Brute-Force Lockout Threshold</span>
            </label>
            <select
              value={data.maxFailedLoginAttempts || 5}
              onChange={(e) =>
                onChange("maxFailedLoginAttempts", parseInt(e.target.value) || 5)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
            >
              <option value={3}>3 Failed Attempts</option>
              <option value={5}>5 Failed Attempts (Recommended)</option>
              <option value={10}>10 Failed Attempts</option>
            </select>
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Locks account IP for {data.lockoutDurationMinutes || 15} minutes following consecutive bad passwords.
            </span>
          </div>
        </div>

        {/* Password Reset Token & Audit Log Retention */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Password Reset Token Expiry */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-violet-600" />
              <span>Password Reset Link Validity (Hours)</span>
            </label>
            <input
              type="number"
              min={1}
              max={24}
              value={data.passwordResetTokenExpiryHours || 1}
              onChange={(e) =>
                onChange("passwordResetTokenExpiryHours", parseInt(e.target.value) || 1)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Reset tokens expire automatically after this timeframe or upon first use.
            </span>
          </div>

          {/* Audit Log Retention Days */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-violet-600" />
              <span>Admin Activity Log Retention (Days)</span>
            </label>
            <select
              value={data.auditLogRetentionDays || 180}
              onChange={(e) =>
                onChange("auditLogRetentionDays", parseInt(e.target.value) || 180)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
            >
              <option value={90}>90 Days (Quarterly Compliance)</option>
              <option value={180}>180 Days (Semi-Annual Compliance)</option>
              <option value={365}>365 Days (1 Full Year - Recommended)</option>
            </select>
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Stores immutable records of all moderation actions and config updates.
            </span>
          </div>
        </div>

        {/* 2FA Policy Toggle */}
        <div className="flex items-start justify-between p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 gap-4">
          <div>
            <span className="font-bold text-slate-900 text-xs block">
              Enforce Hardware / TOTP Two-Factor Authentication for Admins
            </span>
            <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">
              Requires all accounts with staff or super-administrator roles to pair an authenticator app (Google Authenticator, 1Password, or YubiKey).
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
            <input
              type="checkbox"
              checked={data.enforce2faAdmins}
              onChange={(e) => onChange("enforce2faAdmins", e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
          </label>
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
          <span>{isSaving ? "Saving..." : "Save Security Settings"}</span>
        </button>
      </div>
    </div>
  );
}
