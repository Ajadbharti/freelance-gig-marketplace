"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Lock,
  PauseCircle,
  ShieldAlert,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function DangerZoneSection() {
  const { showToast } = useToast();

  const [confirmModalType, setConfirmModalType] = useState(null); // 'deactivate' | 'delete' | null
  const [confirmText, setConfirmText] = useState("");

  function handleConfirmAction() {
    if (confirmModalType === "deactivate") {
      showToast("Freelancer profile deactivated. Gigs hidden from search.", "info");
      setConfirmModalType(null);
    } else if (confirmModalType === "delete") {
      if (confirmText.toLowerCase() !== "delete my account") {
        showToast("Please type 'delete my account' to confirm", "error");
        return;
      }
      showToast("Account deletion request submitted to GigMarket support.", "error");
      setConfirmModalType(null);
      setConfirmText("");
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-rose-200/90 p-6 sm:p-8 shadow-xs space-y-6">
      {/* Section Header */}
      <div className="pb-4 border-b border-rose-100">
        <h2 className="text-lg font-bold text-rose-950 font-headline flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-600" />
          <span>Danger Zone & Account Actions</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Permanent actions regarding your GigMarket freelancer account status and profile data.
        </p>
      </div>

      <div className="space-y-4">
        {/* 1. Deactivate Account */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-amber-950 flex items-center gap-1.5">
              <PauseCircle className="w-4 h-4 text-amber-600" />
              <span>Deactivate Freelancer Account</span>
            </h4>
            <p className="text-xs text-amber-900/80 leading-relaxed max-w-xl">
              Temporarily unpublish your gigs from client search and hide your profile. You can reactivate anytime by logging back in.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setConfirmModalType("deactivate")}
            className="px-4 py-2 rounded-xl bg-white hover:bg-amber-100/80 border border-amber-300 text-amber-800 text-xs font-bold transition cursor-pointer self-start sm:self-center shrink-0 shadow-2xs"
          >
            Deactivate Account
          </button>
        </div>

        {/* 2. Delete Account */}
        <div className="p-4 sm:p-5 rounded-2xl bg-rose-50/50 border border-rose-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-xs sm:text-sm font-bold text-rose-950 flex items-center gap-1.5">
              <Trash2 className="w-4 h-4 text-rose-600" />
              <span>Permanently Delete Account</span>
            </h4>
            <p className="text-xs text-rose-900/80 leading-relaxed max-w-xl">
              Irreversibly delete your freelancer account, portfolio case studies, review history, and chat logs. Available only when zero escrow balances remain.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmText("");
              setConfirmModalType("delete");
            }}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition cursor-pointer self-start sm:self-center shrink-0 shadow-xs"
          >
            Delete Account
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmModalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={() => setConfirmModalType(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 font-headline">
                {confirmModalType === "deactivate"
                  ? "Deactivate Freelancer Profile?"
                  : "Are you absolutely sure?"}
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {confirmModalType === "deactivate"
                  ? "Your active gigs will be paused and your profile hidden from search results. Active orders must still be fulfilled."
                  : "This action is permanent and cannot be undone. All portfolio data, reviews, and transaction records will be erased."}
              </p>
            </div>

            {confirmModalType === "delete" && (
              <div className="space-y-1.5 pt-1">
                <label className="text-[11px] font-bold text-slate-700 block">
                  Type <strong className="text-rose-600">delete my account</strong> to confirm:
                </label>
                <input
                  type="text"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder="delete my account"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono text-slate-900 focus:outline-none focus:border-rose-600"
                />
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setConfirmModalType(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white transition ${
                  confirmModalType === "deactivate"
                    ? "bg-amber-600 hover:bg-amber-700"
                    : "bg-rose-600 hover:bg-rose-700"
                }`}
              >
                {confirmModalType === "deactivate" ? "Confirm Deactivation" : "Confirm Permanent Deletion"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
