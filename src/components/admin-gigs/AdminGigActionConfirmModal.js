"use client";

import { useState } from "react";
import { AlertTriangle, Lock, RotateCcw, ShieldAlert, Trash2, X } from "lucide-react";

export default function AdminGigActionConfirmModal({
  isOpen,
  onClose,
  gig,
  actionType, // 'suspend' | 'delete' | 'restore' | 'publish' | 'reject'
  onConfirm,
}) {
  const [reason, setReason] = useState("terms_violation");
  const [notes, setNotes] = useState("");

  if (!isOpen || !gig) return null;

  const isDelete = actionType === "delete";
  const isSuspend = actionType === "suspend";
  const isReject = actionType === "reject";
  const isRestore = actionType === "restore";
  const isPublish = actionType === "publish";

  function handleConfirmAction() {
    onConfirm(gig.id, actionType, { reason, notes });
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
        {/* Header */}
        <div
          className={`px-6 py-4.5 flex items-center justify-between border-b ${
            isDelete
              ? "bg-rose-50/80 border-rose-100 text-rose-900"
              : isSuspend || isReject
              ? "bg-amber-50/80 border-amber-100 text-amber-900"
              : "bg-emerald-50/80 border-emerald-100 text-emerald-900"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isDelete
                  ? "bg-rose-600 text-white shadow-rose-500/20"
                  : isSuspend || isReject
                  ? "bg-amber-600 text-white shadow-amber-500/20"
                  : "bg-emerald-600 text-white shadow-emerald-500/20"
              } shadow-md`}
            >
              {isDelete ? (
                <Trash2 className="w-5 h-5" />
              ) : isSuspend ? (
                <Lock className="w-5 h-5" />
              ) : isReject ? (
                <AlertTriangle className="w-5 h-5" />
              ) : (
                <RotateCcw className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3 className="font-headline font-black text-sm sm:text-base">
                {isDelete
                  ? "Delete Marketplace Gig"
                  : isSuspend
                  ? "Suspend Marketplace Gig"
                  : isReject
                  ? "Reject Gig Submission"
                  : isPublish
                  ? "Publish Gig to Catalog"
                  : "Restore Marketplace Gig"}
              </h3>
              <p className="text-[11px] opacity-80 truncate max-w-[240px]">
                Target: {gig.title} ({gig.id})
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

        {/* Body */}
        <div className="p-6 space-y-4 text-xs">
          <p className="text-slate-600 leading-relaxed">
            {isDelete
              ? "Deleting this gig permanently removes it from the marketplace database and catalog search. Active orders associated with this gig will complete normally."
              : isSuspend
              ? "Suspending this gig hides it from search results and buyer recommendations until reviewed. Active orders will proceed."
              : isReject
              ? "Rejecting this gig will return it to the seller as rejected with the specified moderation note."
              : "Restoring or publishing this gig will make it immediately searchable and purchase-ready for clients worldwide."}
          </p>

          {/* Reason selection for suspend, delete, or reject */}
          {(isSuspend || isDelete || isReject) && (
            <div className="space-y-3 pt-2">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Moderation Reason</label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-violet-500/20"
                >
                  <option value="terms_violation">Terms of Service Violation</option>
                  <option value="copyright_infringement">Copyright Infringement / Plagiarism</option>
                  <option value="unrealistic_pricing">Misleading Scope / Inappropriate Pricing</option>
                  <option value="poor_quality">Substandard Deliverables / Low Quality</option>
                  <option value="prohibited_service">Prohibited / Restricted Marketplace Category</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Internal Compliance Audit Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record rationale for compliance log..."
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
                isDelete
                  ? "bg-rose-600 hover:bg-rose-700 shadow-rose-500/20"
                  : isSuspend || isReject
                  ? "bg-amber-600 hover:bg-amber-700 shadow-amber-500/20"
                  : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20"
              }`}
            >
              {isDelete
                ? "Confirm Permanent Delete"
                : isSuspend
                ? "Confirm Suspension"
                : isReject
                ? "Confirm Rejection"
                : "Confirm Action"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
