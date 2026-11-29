"use client";

import { Check, CheckCircle2, Download, Printer, ShieldCheck, X } from "lucide-react";

export default function AdminPaymentReceiptModal({
  isOpen,
  payment,
  onClose,
}) {
  if (!isOpen || !payment) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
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
              <span className="font-bold text-sm text-slate-900 font-headline">
                Official Marketplace Receipt
              </span>
              <span className="bg-amber-100 text-amber-800 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-amber-200">
                Simulated Sandbox
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Receipt Body */}
          <div className="p-6 space-y-5 text-xs">
            {/* Top Logo & Info */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div>
                <div className="text-base font-black text-slate-900 font-headline tracking-tight">
                  GigMarket Escrow Inc.
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Platform Payment & Escrow Settlement Record
                </p>
                <div className="text-[10px] text-slate-400 font-mono mt-1">
                  Tax ID: EU-GM-982149182 • Sandbox Demo
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Receipt Ref
                </span>
                <span className="font-mono font-bold text-slate-900 text-xs">
                  {payment.id}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {payment.paymentDate}
                </span>
              </div>
            </div>

            {/* Billed To / Specialization */}
            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                  Billed Client:
                </span>
                <strong className="text-slate-900 block">{payment.client.name}</strong>
                <span className="text-slate-500 block truncate">{payment.client.company || payment.client.email}</span>
                <span className="text-slate-400 text-[10px] block">{payment.client.billingAddress || payment.client.country}</span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                  Disbursed Specialist:
                </span>
                <strong className="text-slate-900 block">{payment.freelancer.name}</strong>
                <span className="text-slate-500 block">{payment.freelancer.title}</span>
                <span className="text-slate-400 text-[10px] block">{payment.freelancer.country}</span>
              </div>
            </div>

            {/* Line Items */}
            <div className="space-y-2">
              <div className="flex justify-between font-bold text-slate-800 text-[11px] pb-1 border-b border-slate-200">
                <span>Description</span>
                <span>Amount</span>
              </div>

              <div className="flex justify-between text-slate-700">
                <div className="max-w-[280px]">
                  <span className="font-semibold block truncate">{payment.gig.title}</span>
                  <span className="text-[10px] text-slate-400">Order #{payment.orderId} • {payment.package.name} Tier</span>
                </div>
                <span className="font-bold">${payment.orderAmount.toFixed(2)}</span>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-1 text-slate-600">
                <div className="flex justify-between">
                  <span>Gross Order Subtotal:</span>
                  <span>${payment.orderAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Platform Commission (10%):</span>
                  <span>+${payment.platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-900 text-sm pt-2 border-t border-slate-200">
                  <span>Net Freelancer Payout:</span>
                  <span>${payment.freelancerEarnings.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment Verification Footer */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Authorized via {payment.paymentMethod}
              </span>
              <span className="font-mono text-[10px]">
                Auth: {payment.gatewayRef.substring(0, 16)}...
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/60">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 text-xs font-bold transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Receipt</span>
            </button>

            <button
              type="button"
              onClick={() => {
                alert(`Exporting PDF Receipt for ${payment.id}...`);
                onClose();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs shadow-violet-500/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
