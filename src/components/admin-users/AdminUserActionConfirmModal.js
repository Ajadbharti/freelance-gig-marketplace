"use client";

import { useState } from "react";
import { AlertTriangle, Ban, PauseCircle, ShieldAlert, X } from "lucide-react";

export default function AdminUserActionConfirmModal({
  isOpen,
  onClose,
  user,
  actionType, // 'suspend' | 'block' | 'reactivate' | 'unblock'
  onConfirm,
}) {
  const [reason, setReason] = useState("Suspected KYC discrepancy / policy violation");

  if (!isOpen || !user) return null;

  const isSuspend = actionType === "suspend";
  const isBlock = actionType === "block";
  const isReactivate = actionType === "reactivate";
  const isUnblock = actionType === "unblock";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
              isBlock
                ? "bg-rose-50 text-rose-600"
                : isSuspend
                ? "bg-amber-50 text-amber-600"
                : "bg-emerald-50 text-emerald-600"
            }`}
          >
            {isBlock ? <Ban className="w-5 h-5" /> : isSuspend ? <PauseCircle className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div>
          <h3 className="text-base font-bold text-slate-900 font-headline">
            {isSuspend && `Suspend User ${user.name}?`}
            {isBlock && `Block User ${user.name} Permanently?`}
            {isReactivate && `Reactivate User ${user.name}?`}
            {isUnblock && `Lift Block on ${user.name}?`}
          </h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            {isSuspend &&
              "The user will be temporarily restricted from accepting new contracts, submitting gigs, or initiating withdrawals until this suspension is reviewed."}
            {isBlock &&
              "The user account will be permanently banned from GigMarket. Their active gigs will be removed from marketplace discovery."}
            {isReactivate &&
              "The user account will be restored to Active standing with normal marketplace privileges."}
            {isUnblock &&
              "The account block will be lifted. The user may log in again."}
          </p>
        </div>

        {(isSuspend || isBlock) && (
          <div className="space-y-1.5 pt-1 text-xs">
            <label className="text-[11px] font-bold text-slate-700 block">
              Governance Action Reason:
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs focus:outline-none focus:border-violet-600"
            >
              <option value="Suspected KYC discrepancy / policy violation">Suspected KYC discrepancy / policy violation</option>
              <option value="Fraud prevention / card testing activity">Fraud prevention / card testing activity</option>
              <option value="Multiple spam / harassment complaints">Multiple spam / harassment complaints</option>
              <option value="Off-platform payment solicitation attempt">Off-platform payment solicitation attempt</option>
              <option value="Manual administrative hold">Manual administrative hold</option>
            </select>
          </div>
        )}

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm(user.id, actionType, reason);
              onClose();
            }}
            className={`px-5 py-2 rounded-xl text-xs font-bold text-white transition ${
              isBlock
                ? "bg-rose-600 hover:bg-rose-700 shadow-xs"
                : isSuspend
                ? "bg-amber-600 hover:bg-amber-700 shadow-xs"
                : "bg-emerald-600 hover:bg-emerald-700 shadow-xs"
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
  );
}
