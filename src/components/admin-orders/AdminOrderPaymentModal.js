"use client";

import { CreditCard, DollarSign, Download, Lock, ShieldCheck, X } from "lucide-react";

export default function AdminOrderPaymentModal({
  isOpen,
  order,
  onClose,
}) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  Payment & Escrow Details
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

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Top Vault Badge */}
            <div className="p-4 rounded-2xl bg-gradient-to-tr from-slate-900 to-indigo-950 text-white flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-300 uppercase tracking-wider font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Marketplace Escrow State
                </div>
                <div className="text-2xl font-black font-headline mt-0.5">
                  ${order.financials.orderAmount.toFixed(2)}
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  order.financials.paymentStatus === "Released"
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
                    : order.financials.paymentStatus === "Refunded"
                    ? "bg-rose-500/20 text-rose-300 border-rose-400/40"
                    : "bg-amber-500/20 text-amber-300 border-amber-400/40"
                }`}
              >
                {order.financials.paymentStatus}
              </span>
            </div>

            {/* Fee Breakdown Table */}
            <div className="rounded-2xl border border-slate-200/90 overflow-hidden text-xs">
              <div className="bg-slate-50/80 px-4 py-2.5 font-bold text-slate-700 uppercase tracking-wider text-[11px] border-b border-slate-100">
                Ledger Settlement
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-600">Client Charged (Gross):</span>
                  <strong className="text-slate-900">
                    ${order.financials.orderAmount.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Platform Commission (10%):</span>
                  <strong className="font-bold">
                    +${order.financials.platformFee.toFixed(2)}
                  </strong>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-100">
                  <span className="text-slate-900 font-semibold">Freelancer Net Payout (90%):</span>
                  <strong className="text-slate-900 font-bold text-sm">
                    ${order.financials.freelancerEarnings.toFixed(2)}
                  </strong>
                </div>
              </div>
            </div>

            {/* Payment Gateway Specs */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Method:</span>
                <span className="font-semibold text-slate-800">
                  {order.financials.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Gateway Transaction ID:</span>
                <span className="font-mono text-slate-600">
                  {order.financials.transactionId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Captured Date:</span>
                <span className="text-slate-700 font-medium">
                  {order.dates.orderDate}
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/60">
            <button
              type="button"
              onClick={() => alert(`Generating PDF Receipt for #${order.id}...`)}
              className="flex items-center gap-1.5 text-violet-700 hover:text-violet-900 text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Tax Invoice</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
