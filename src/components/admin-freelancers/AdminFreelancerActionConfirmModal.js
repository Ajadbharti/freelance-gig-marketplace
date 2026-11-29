"use client";

import { useState } from "react";
import { AlertTriangle, Lock, ShieldAlert, Unlock, X } from "lucide-react";

export default function AdminFreelancerActionConfirmModal({
  isOpen,
  onClose,
  freelancer,
  actionType, // 'suspend' | 'reactivate' | 'block' | 'unblock'
  onConfirm,
}) {
  const [reason, setReason] = useState("terms_violation");
  const [adminNotes, setAdminNotes] = useState("");

  if (!isOpen || !freelancer) return null;

  const isSuspend = actionType === "suspend";
  const isBlock = actionType === "block";
  const isReactivate = actionType === "reactivate";
  const isUnblock = actionType === "unblock";

  function handleConfirmAction() {
    onConfirm(freelancer.id, actionType, { reason, adminNotes });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 animate-in zoom-in-95 duration-200 my-8">
        {/* Modal Header */}
        <div
          className={`px-6 py-4.5 flex items-center justify-between border-b ${
            isBlock
              ? "bg-rose-50/80 border-rose-100 text-rose-900"
              : isSuspend
              ? "bg-amber-50/80 border-amber-100 text-amber-900"
              : "bg-emerald-50/80 border-emerald-100 text-emerald-900"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isBlock
                  ? "bg-rose-600 text-white shadow-rose-500/20"
                  : isSuspend
                  ? "bg-amber-600 text-white shadow-amber-500/20"
                  : "bg-emerald-600 text-white shadow-emerald-500/20"
              } shadow-md`}
            >
              {isBlock ? (
                <ShieldAlert className="w-5 h-5" />
              ) : isSuspend ? (
                <Lock className="w-5 h-5" />
              ) : (
                <Unlock className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="font-headline font-black text-sm sm:text-base">
                {isBlock
                  ? "Block Freelancer Account"
                  : isSuspend
                  ? "Suspend Freelancer Account"
                  : isReactivate
                  ? "Reactivate Freelancer Account"
                  : "Unblock Freelancer Account"}
              </h3>
              <p className="text-[11px] opacity-80">
                Action target: {freelancer.name} ({freelancer.id})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-xl hover:bg-black/5 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 text-xs">
          <p className="text-slate-600 leading-relaxed">
            {isBlock
              ? "Blocking this freelancer permanently terminates their marketplace presence. Active orders will be paused, published gigs hidden, and escrow funds frozen pending manual mediation."
              : isSuspend
              ? "Suspending this freelancer temporarily pauses their published gigs from search and prevents new order checkouts until reviewed."
              : "Reactivating this freelancer will restore their profile, published gigs visibility, and order acceptance capabilities."}
          </p>

          {/* Reason selection for suspend / block */}
          {(isSuspend || isBlock) && (
            <div className="space-y-3 pt-2">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Governance Reason</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-violet-500/20"
                >
                  <option value="terms_violation">Terms of Service Violation</option>
                  <option value="suspicious_activity">Suspicious Activity / Bot Scraping</option>
                  <option value="client_dispute">Unresolved Client Dispute or Escrow Claim</option>
                  <option value="identity_failed">Failed Identity KYC or Fake Credentials</option>
                  <option value="poor_conduct">Unprofessional Communication Conduct</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Internal Admin Notes (Audit Trail)</label>
                <textarea
                  rows={2}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Record justification for marketplace audit compliance..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 resize-none"
                />
              </div>
            </div>
          )}

          {/* Confirmation Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleConfirmAction}
              className={`px-5 py-2 rounded-xl text-white font-bold transition shadow-xs cursor-pointer ${
                isBlock
                  ? "bg-rose-600 hover:bg-rose-700 shadow-rose-500/20"
                  : isSuspend
                  ? "bg-amber-600 hover:bg-amber-700 shadow-amber-500/20"
                  : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20"
              }`}
            >
              {isBlock
                ? "Confirm Permanent Block"
                : isSuspend
                ? "Confirm Suspension"
                : "Confirm Reactivation"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
