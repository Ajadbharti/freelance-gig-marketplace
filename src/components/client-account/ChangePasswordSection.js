"use client";

import { useState } from "react";
import { Check, Eye, EyeOff, KeyRound, Lock, ShieldCheck, X } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function ChangePasswordSection() {
  const { showToast } = useToast();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [isUpdating, setIsUpdating] = useState(false);

  // Requirements checks
  const checks = {
    length: newPassword.length >= 8,
    uppercase: /[A-Z]/.test(newPassword),
    lowercase: /[a-z]/.test(newPassword),
    number: /[0-9]/.test(newPassword),
    special: /[^A-Za-z0-9]/.test(newPassword),
    matches: newPassword.length > 0 && newPassword === confirmPassword,
  };

  const allPassed =
    checks.length &&
    checks.uppercase &&
    checks.lowercase &&
    checks.number &&
    checks.special &&
    checks.matches;

  function handleUpdatePassword(e) {
    e.preventDefault();

    if (!currentPassword) {
      showToast("Please enter your current account password.", "error");
      return;
    }

    if (!allPassed) {
      showToast("Please ensure your new password meets all security criteria.", "error");
      return;
    }

    setIsUpdating(true);
    setTimeout(() => {
      setIsUpdating(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      showToast("Password updated successfully across all active sessions!", "success");
    }, 600);
  }

  return (
    <section id="section-password" className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-violet-600" />
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Change Password
          </h3>
        </div>
        <p className="font-sans text-xs text-slate-500 mt-0.5">
          Choose a strong, unique password to safeguard your client wallet and contract authorizations.
        </p>
      </div>

      <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-2xl">
        
        {/* Current Password */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-700">
            Current Password
          </label>
          <div className="relative flex items-center rounded-2xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition-all">
            <Lock className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
            <input
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full bg-transparent px-3 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((prev) => !prev)}
              className="p-2 mr-1 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* New Password & Confirm Password Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* New Password */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              New Password
            </label>
            <div className="relative flex items-center rounded-2xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition-all">
              <Lock className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
              <input
                type={showNew ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full bg-transparent px-3 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                className="p-2 mr-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm New Password */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Confirm New Password
            </label>
            <div className="relative flex items-center rounded-2xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition-all">
              <Lock className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full bg-transparent px-3 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                className="p-2 mr-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

        </div>

        {/* Password Security Criteria */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 font-sans">
            Password Requirements
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className={`flex items-center gap-1.5 ${checks.length ? "text-emerald-700 font-semibold" : "text-slate-500"}`}>
              {checks.length ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />}
              <span>At least 8 characters</span>
            </div>

            <div className={`flex items-center gap-1.5 ${checks.uppercase ? "text-emerald-700 font-semibold" : "text-slate-500"}`}>
              {checks.uppercase ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />}
              <span>At least one uppercase letter</span>
            </div>

            <div className={`flex items-center gap-1.5 ${checks.lowercase ? "text-emerald-700 font-semibold" : "text-slate-500"}`}>
              {checks.lowercase ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />}
              <span>At least one lowercase letter</span>
            </div>

            <div className={`flex items-center gap-1.5 ${checks.number ? "text-emerald-700 font-semibold" : "text-slate-500"}`}>
              {checks.number ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />}
              <span>At least one number</span>
            </div>

            <div className={`flex items-center gap-1.5 ${checks.special ? "text-emerald-700 font-semibold" : "text-slate-500"}`}>
              {checks.special ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />}
              <span>At least one special character</span>
            </div>

            <div className={`flex items-center gap-1.5 ${checks.matches ? "text-emerald-700 font-semibold" : "text-slate-500"}`}>
              {checks.matches ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <span className="w-3.5 h-3.5 rounded-full border border-slate-300 inline-block" />}
              <span>Passwords match</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={!allPassed || isUpdating}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-md shadow-violet-500/20 transition disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isUpdating ? "Updating Password..." : "Update Password"}</span>
          </button>
        </div>

      </form>
    </section>
  );
}
