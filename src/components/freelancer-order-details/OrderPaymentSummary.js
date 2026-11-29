"use client";

import { ShieldCheck, DollarSign, Receipt, Lock } from "lucide-react";

export default function OrderPaymentSummary({ order }) {
  const baseAmount = order.baseAmount;
  const extrasAmount = order.extrasAmount || 0;
  const grossSubtotal = baseAmount + extrasAmount;
  const platformFee = order.platformFee || Math.round(grossSubtotal * 0.1);
  const netEarnings = grossSubtotal - platformFee;

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
          Payment &amp; Earnings Summary
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          <ShieldCheck className="w-3 h-3 text-emerald-600" />
          <span>Escrow Backed</span>
        </span>
      </div>

      {/* Breakdown List */}
      <div className="space-y-2.5 text-xs sm:text-sm">
        {/* Package Amount */}
        <div className="flex items-center justify-between text-slate-600">
          <span>Package Amount ({order.package.split(" ")[0]})</span>
          <span className="font-mono font-semibold text-slate-900">
            ${baseAmount}.00
          </span>
        </div>

        {/* Additional Services */}
        {extrasAmount > 0 && (
          <div className="flex items-center justify-between text-slate-600">
            <span>Additional Services (Fast 2-Day Delivery)</span>
            <span className="font-mono font-semibold text-slate-900">
              +${extrasAmount}.00
            </span>
          </div>
        )}

        {/* Gross Subtotal */}
        <div className="flex items-center justify-between text-slate-700 pt-1 border-t border-slate-100 font-medium">
          <span>Gross Order Total</span>
          <span className="font-mono font-bold text-slate-900">
            ${grossSubtotal}.00
          </span>
        </div>

        {/* Platform Fee */}
        <div className="flex items-center justify-between text-slate-500">
          <span>Platform Fee (10% Tier)</span>
          <span className="font-mono text-rose-600 font-medium">
            -${platformFee}.00
          </span>
        </div>

        {/* Freelancer Net Earnings */}
        <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-900 font-sans block">
              Your Net Earnings
            </span>
            <span className="text-[10px] text-slate-400 font-sans">
              To be released upon milestone sign-off
            </span>
          </div>
          <span className="font-headline text-xl sm:text-2xl font-extrabold text-emerald-700">
            ${netEarnings}.00
          </span>
        </div>
      </div>

      {/* Payment Status & Transaction Info */}
      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-500 font-sans">Payment Status:</span>
          <span className="font-bold text-slate-800 flex items-center gap-1">
            <Lock className="w-3 h-3 text-emerald-600" />
            <span>{order.paymentStatus}</span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500 font-sans">Transaction Ref:</span>
          <span className="font-mono text-slate-600 text-[11px]">
            {order.transactionId}
          </span>
        </div>
      </div>
    </div>
  );
}
