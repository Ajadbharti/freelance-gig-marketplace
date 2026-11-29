"use client";

import { useState } from "react";
import { AlertTriangle, ShieldAlert, X, XCircle } from "lucide-react";

export default function AdminOrderCancelModal({
  isOpen,
  order,
  onClose,
  onConfirmCancel,
}) {
  const [cancellationReason, setCancellationReason] = useState("mutual_agreement");
  const [refundType, setRefundType] = useState("full"); // 'full' | 'none'
  const [adminNotes, setAdminNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !order) return null;

  const isCompleted = order.status === "Completed";

  const handleCancelSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      onConfirmCancel(order.id, cancellationReason, refundType, adminNotes);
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
              <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <XCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  {isCompleted ? "Order Cancellation Blocked" : "Cancel Order"}
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  #{order.id}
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

          {/* Body */}
          {isCompleted ? (
            /* Condition: Order already completed */
            <div className="p-6 space-y-4">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Cannot Cancel Completed Orders</span>
                </div>
                <p className="text-amber-800 leading-relaxed">
                  This order was already marked as <strong>Completed</strong> and escrow funds (${order.financials.freelancerEarnings.toFixed(2)}) have been released to the freelancer.
                </p>
                <p className="text-amber-800 leading-relaxed">
                  To reverse a completed transaction, please open a formal <strong>Dispute Resolution</strong> case through Payments.
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
                >
                  Understood
                </button>
              </div>
            </div>
          ) : (
            /* Active order - cancellation allowed */
            <form onSubmit={handleCancelSubmit} className="p-6 space-y-4">
              <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/80 text-rose-900 text-xs leading-relaxed">
                Cancelling this order will stop all milestones and update the status to <strong>Cancelled</strong>.
              </div>

              {/* Reason */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Cancellation Reason <span className="text-rose-500">*</span>
                </label>
                <select
                  value={cancellationReason}
                  onChange={(e) => setCancellationReason(e.target.value)}
                  className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition cursor-pointer"
                >
                  <option value="mutual_agreement">Mutual agreement between client and freelancer</option>
                  <option value="freelancer_unresponsive">Freelancer unresponsive / missed delivery</option>
                  <option value="client_request">Client requested prior to work starting</option>
                  <option value="terms_violation">Violation of GigMarket Marketplace Terms</option>
                  <option value="fraud_chargeback">Suspected fraudulent activity / chargeback risk</option>
                </select>
              </div>

              {/* Refund Options */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Escrow Refund Processing
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <label
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition ${
                      refundType === "full"
                        ? "border-rose-500 bg-rose-50/50 text-rose-900 font-bold"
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
                    <div className="w-3.5 h-3.5 rounded-full border border-rose-500 flex items-center justify-center shrink-0">
                      {refundType === "full" && (
                        <div className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                      )}
                    </div>
                    <span>Full 100% Refund (${order.financials.orderAmount.toFixed(2)})</span>
                  </label>

                  <label
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition ${
                      refundType === "none"
                        ? "border-rose-500 bg-rose-50/50 text-rose-900 font-bold"
                        : "border-slate-200 text-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="refundType"
                      value="none"
                      checked={refundType === "none"}
                      onChange={(e) => setRefundType(e.target.value)}
                      className="sr-only"
                    />
                    <div className="w-3.5 h-3.5 rounded-full border border-rose-500 flex items-center justify-center shrink-0">
                      {refundType === "none" && (
                        <div className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                      )}
                    </div>
                    <span>No Refund (Hold Escrow)</span>
                  </label>
                </div>
              </div>

              {/* Admin Note */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Admin Notes & Audit Log <span className="text-slate-400 normal-case font-normal">(optional)</span>
                </label>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  rows={2}
                  placeholder="Record internal explanation for order cancellation..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  Keep Order Active
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-xs shadow-rose-500/20 cursor-pointer"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? "Cancelling..." : "Confirm Cancellation"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
