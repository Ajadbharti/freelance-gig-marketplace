"use client";

import { X, Receipt, ShieldCheck, CheckCircle2, Download, Building2 } from "lucide-react";
import { TRANSACTION_STATUS_CONFIG } from "./earningsData";

export default function TransactionDetailsModal({
  isOpen,
  onClose,
  transaction,
}) {
  if (!isOpen || !transaction) return null;

  const statusConfig =
    TRANSACTION_STATUS_CONFIG[transaction.status] ||
    TRANSACTION_STATUS_CONFIG.Completed;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-headline text-base font-bold text-slate-900">
                Transaction Receipt
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                {transaction.id || transaction.ref}
              </p>
            </div>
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
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Status Badge & Net Amount Header */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
                Net Disbursed
              </span>
              <p className="font-headline text-2xl font-extrabold text-slate-900">
                ${transaction.netAmount ?? transaction.amount}.00
              </p>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
              <span>{transaction.status}</span>
            </span>
          </div>

          {/* Details Grid */}
          <div className="space-y-3 text-xs sm:text-sm">
            {transaction.orderId && (
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Related Order:</span>
                <span className="font-mono font-bold text-slate-900">
                  #{transaction.orderId}
                </span>
              </div>
            )}

            {transaction.gigTitle && (
              <div className="flex items-start justify-between py-2 border-b border-slate-100 gap-4">
                <span className="text-slate-500 shrink-0">Service:</span>
                <span className="font-semibold text-slate-900 text-right">
                  {transaction.gigTitle}
                </span>
              </div>
            )}

            {transaction.client && (
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Client / Counterparty:</span>
                <span className="font-semibold text-slate-900">
                  {transaction.client}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Transaction Date:</span>
              <span className="font-mono text-slate-800">
                {transaction.date}
              </span>
            </div>

            {transaction.grossAmount && (
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Gross Invoiced:</span>
                <span className="font-mono font-bold text-slate-900">
                  ${transaction.grossAmount}.00
                </span>
              </div>
            )}

            {transaction.platformFee !== undefined && (
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">GigMarket Service Fee (10%):</span>
                <span className="font-mono text-rose-600 font-semibold">
                  -${transaction.platformFee}.00
                </span>
              </div>
            )}

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Payment Channel:</span>
              <span className="font-mono text-slate-800">
                {transaction.paymentMethod || transaction.method || "Smart Escrow Direct"}
              </span>
            </div>
          </div>

          {/* Notes */}
          {transaction.note && (
            <div className="p-3.5 rounded-2xl bg-violet-50/50 border border-violet-100 text-xs text-violet-900 leading-relaxed font-sans">
              <span className="font-bold block">Ledger Verification:</span>
              {transaction.note}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-400 font-mono">
            GigMarket Ledger Verified
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
          >
            Close Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
