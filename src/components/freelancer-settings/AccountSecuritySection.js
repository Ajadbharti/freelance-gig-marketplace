"use client";

import { useState } from "react";
import {
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Laptop,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function AccountSecuritySection({ initialSecurity, onSavePassword }) {
  const { showToast } = useToast();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [sessions, setSessions] = useState(initialSecurity.activeSessions || []);

  // Password requirements calculation
  const hasMinLength = newPassword.length >= 8;
  const hasUppercase = /[A-Z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const hasSymbol = /[^A-Za-z0-9]/.test(newPassword);
  const isMatch = Boolean(newPassword && newPassword === confirmPassword);

  function handleUpdatePassword(e) {
    e.preventDefault();
    if (!currentPassword) {
      showToast("Please enter your current password", "error");
      return;
    }
    if (!hasMinLength || !hasUppercase || !hasNumber) {
      showToast("New password does not meet security criteria", "error");
      return;
    }
    if (!isMatch) {
      showToast("New passwords do not match", "error");
      return;
    }

    onSavePassword?.({ currentPassword, newPassword });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    showToast("Password updated successfully!", "success");
  }

  function handleTerminateSession(id) {
    setSessions(sessions.filter((s) => s.id !== id));
    showToast("Session terminated", "info");
  }

  function handleLogOutAll() {
    // Keep only current session
    setSessions(sessions.filter((s) => s.isCurrent));
    showToast("Logged out of all other devices successfully", "success");
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-9">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-violet-600" />
          <span>Account Security & Authentication</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Safeguard your earnings, credentials, and active platform sessions.
        </p>
      </div>

      {/* 1. Change Password Form */}
      <form onSubmit={handleUpdatePassword} className="space-y-5">
        <h3 className="text-sm font-bold text-slate-900 font-headline uppercase tracking-wider">
          Change Password
        </h3>

        {/* Current Password */}
        <div className="space-y-1.5 max-w-md">
          <label className="text-xs font-bold text-slate-700">Current Password *</label>
          <div className="relative">
            <input
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full pl-3.5 pr-10 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* New Password & Confirm */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">New Password *</label>
            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-3.5 pr-10 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Confirm New Password *</label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-3.5 pr-10 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Password Requirements Checklist */}
        <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 max-w-2xl space-y-2">
          <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
            Password Criteria
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className={`flex items-center gap-1.5 ${hasMinLength ? "text-emerald-700 font-semibold" : "text-slate-400"}`}>
              {hasMinLength ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />}
              <span>8+ chars</span>
            </div>
            <div className={`flex items-center gap-1.5 ${hasUppercase ? "text-emerald-700 font-semibold" : "text-slate-400"}`}>
              {hasUppercase ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />}
              <span>1 uppercase</span>
            </div>
            <div className={`flex items-center gap-1.5 ${hasNumber ? "text-emerald-700 font-semibold" : "text-slate-400"}`}>
              {hasNumber ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />}
              <span>1 number</span>
            </div>
            <div className={`flex items-center gap-1.5 ${isMatch ? "text-emerald-700 font-semibold" : "text-slate-400"}`}>
              {isMatch ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-300" />}
              <span>Passwords match</span>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-sm transition cursor-pointer"
        >
          Update Password
        </button>
      </form>

      {/* 2. Active Sessions Management */}
      <div className="space-y-4 pt-6 border-t border-slate-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-headline uppercase tracking-wider">
              Active Devices & Sessions
            </h3>
            <p className="text-xs text-slate-500">
              Devices currently signed in with your freelancer account credentials.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogOutAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100/70 text-rose-700 text-xs font-bold transition cursor-pointer self-start sm:self-center shadow-2xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out From All Devices</span>
          </button>
        </div>

        <div className="space-y-3">
          {sessions.map((sess) => {
            const isMobile = sess.device.includes("iPhone") || sess.device.includes("Android");
            return (
              <div
                key={sess.id}
                className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 shrink-0 shadow-2xs">
                    {isMobile ? <Smartphone className="w-5 h-5" /> : <Laptop className="w-5 h-5" />}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                        {sess.device}
                      </h4>
                      {sess.isCurrent && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200/80">
                          Current Device
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {sess.browser} • {sess.location} • <span className="font-mono text-[11px]">{sess.ipAddress}</span>
                    </p>
                    <span className="text-[11px] text-slate-400 block mt-0.5">
                      {sess.lastActive}
                    </span>
                  </div>
                </div>

                {!sess.isCurrent && (
                  <button
                    type="button"
                    onClick={() => handleTerminateSession(sess.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-white transition cursor-pointer shrink-0"
                    title="Terminate session"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
