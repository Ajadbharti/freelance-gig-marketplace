"use client";

import { useState } from "react";
import { Check, X, AlertTriangle, ShieldCheck } from "lucide-react";

export default function NewOrderActionModal({
  isOpen,
  onClose,
  order,
  actionType = "accept", // 'accept' | 'reject'
  onConfirm,
}) {
  const [reason, setReason] = useState("");
  const isAccept = actionType === "accept";

  if (!isOpen || !order) return null;

  function handleSubmit() {
    onConfirm(order, actionType, reason);
    setReason("");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden p-6 space-y-5 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header Icon & Close */}
        <div className="flex items-start justify-between">
          <div
            className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
              isAccept
                ? "bg-violet-50 text-violet-600 border border-violet-100"
                : "bg-rose-50 text-rose-600 border border-rose-100"
            }`}
          >
            {isAccept ? <Check className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="font-headline text-lg font-bold text-slate-900">
            {isAccept ? "Accept Incoming Order" : "Decline Order Request"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
            {isAccept ? (
              <>
                You are about to accept order{" "}
                <span className="font-semibold text-slate-800">#{order.id}</span>{" "}
                from <span className="font-semibold text-slate-800">{order.client.name}</span> (${order.amount}). The delivery countdown timer will begin immediately.
              </>
            ) : (
              <>
                Are you sure you want to decline order{" "}
                <span className="font-semibold text-slate-800">#{order.id}</span>? Escrow funds will be returned to the client and this order will be cancelled.
              </>
            )}
          </p>

          {!isAccept && (
            <div className="pt-2 space-y-1">
              <label className="text-xs font-bold text-slate-700 font-sans block">
                Reason for declining (optional):
              </label>
              <textarea
                rows={2}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Current capacity is fully booked; client requirements outside gig scope..."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-rose-500"
              />
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer ${
              isAccept
                ? "bg-violet-600 hover:bg-violet-700"
                : "bg-rose-600 hover:bg-rose-700"
            }`}
          >
            {isAccept ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            <span>{isAccept ? "Accept & Start Order" : "Decline Request"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
