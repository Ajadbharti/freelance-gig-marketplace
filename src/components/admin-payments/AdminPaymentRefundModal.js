"use client";

import { useState } from "react";
import { AlertTriangle, RotateCcw, ShieldAlert, X } from "lucide-react";

export default function AdminPaymentRefundModal({
  isOpen,
  payment,
  onClose,
  onConfirmRefund,
}) {
  const [refundReason, setRefundReason] = useState("mutual_cancellation");
  const [refundType, setRefundType] = useState("full");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !payment) return null;

  const handleRefundSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      onConfirmRefund(payment.id, refundReason, refundType, notes);
      setIsSubmitting(false);
      onClose();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                <RotateCcw className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  Process Escrow Refund
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  {payment.id} • #{payment.orderId}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleRefundSubmit} className="p-6 space-y-4">
            {/* Warning capsule */}
            <div className="p-3.5 rounded-xl bg-purple-50/80 border border-purple-200 text-purple-900 space-y-1 text-xs leading-relaxed">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="w-4 h-4 text-purple-700 shrink-0" />
                <span>Simulated Escrow Reversal</span>
              </div>
              <p className="text-purple-800">
                Refunding will release the held escrow funds back to <strong>{payment.client.name}</strong> and update the transaction status to <strong>Refunded</strong>.
              </p>
            </div>

            {/* Transaction Amount Summary */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
              <span className="text-slate-500">Gross Transaction Amount:</span>
              <strong className="text-slate-900 text-sm font-headline">
                ${payment.orderAmount.toFixed(2)}
              </strong>
            </div>

            {/* Refund Reason */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Refund Reason <span className="text-rose-500">*</span>
              </label>
              <select
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
              >
                <option value="mutual_cancellation">Mutual agreement: Order cancelled before completion</option>
                <option value="freelancer_unresponsive">Freelancer unresponsive / delivery missed</option>
                <option value="quality_dispute">Quality dispute resolved in client's favor</option>
                <option value="fraud_investigation">Risk / Fraud mitigation refund</option>
                <option value="administrative_override">Administrative override</option>
              </select>
            </div>

            {/* Refund Scope */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Refund Amount Scope
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <label
                  className={`flex items-center gap-2 p-3 rounded-xl border text-xs cursor-pointer ${
                    refundType === "full"
                      ? "border-purple-600 bg-purple-50 text-purple-900 font-bold"
                      : "border-slate-200 text-slate-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="refundType"
                    value="full"
                    checked={refundType === "full"}
                    onChange={(e) => setRefundType(e.target.value)}
                    className="sr-only"
                  />
                  <span>Full 100% (${payment.orderAmount.toFixed(2)})</span>
                </label>

                <label
                  className={`flex items-center gap-2 p-3 rounded-xl border text-xs cursor-pointer ${
                    refundType === "partial"
                      ? "border-purple-600 bg-purple-50 text-purple-900 font-bold"
                      : "border-slate-200 text-slate-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="refundType"
                    value="partial"
                    checked={refundType === "partial"}
                    onChange={(e) => setRefundType(e.target.value)}
                    className="sr-only"
                  />
                  <span>50% Partial (${(payment.orderAmount / 2).toFixed(2)})</span>
                </label>
              </div>
            </div>

            {/* Admin Audit Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Admin Audit Explanation <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="Log internal reason for this escrow reversal..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition shadow-xs shadow-purple-500/20 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isSubmitting ? "Processing..." : "Confirm & Refund Escrow"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
