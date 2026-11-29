"use client";

import { CheckCircle2, Shield, X } from "lucide-react";

export default function AdminApproveConfirmModal({
  isOpen,
  onClose,
  submission,
  onConfirm,
}) {
  if (!isOpen || !submission) return null;

  function handleConfirm() {
    onConfirm(submission.id);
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
        <div className="px-6 py-4.5 bg-emerald-50/80 border-b border-emerald-100 flex items-center justify-between text-emerald-900">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-headline font-black text-sm sm:text-base">
                Approve Marketplace Gig
              </h3>
              <p className="text-[11px] text-emerald-700">
                Publishing to Live Catalog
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
            Are you sure you want to approve this service? This action will immediately publish{" "}
            <strong className="text-slate-900">{submission.title}</strong> by{" "}
            <strong className="text-slate-900">{submission.freelancer.name}</strong> to the public marketplace catalog.
          </p>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded text-[10px]">
                {submission.category}
              </span>
              <span className="font-black text-slate-900 text-xs">
                ${submission.startingPrice} starting
              </span>
            </div>
            <p className="font-semibold text-slate-800 text-xs truncate">
              {submission.title}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition shadow-xs shadow-emerald-500/20 cursor-pointer flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Confirm & Publish</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
