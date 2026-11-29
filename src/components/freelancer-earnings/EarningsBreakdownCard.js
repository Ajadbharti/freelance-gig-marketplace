"use client";

import { PieChart, Percent, DollarSign, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function EarningsBreakdownCard({ breakdown }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Earnings &amp; Revenue Breakdown
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Transparent fee structure and platform ledger allocation.
          </p>
        </div>

        <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl">
          90% Net Retention
        </span>
      </div>

      {/* Visual Multi-Segment Bar */}
      <div className="space-y-2">
        <div className="w-full h-4 rounded-full bg-slate-100 flex overflow-hidden p-0.5">
          <div
            style={{ width: "90%" }}
            className="h-full bg-emerald-500 rounded-l-full"
            title="Net Earnings: 90%"
          />
          <div
            style={{ width: "10%" }}
            className="h-full bg-violet-500 rounded-r-full"
            title="Platform Fee: 10%"
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 font-sans">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Net Freelancer Revenue (90%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
            <span>GigMarket Fee (10%)</span>
          </div>
        </div>
      </div>

      {/* 4 Line Items Breakdown */}
      <div className="divide-y divide-slate-100 text-xs sm:text-sm">
        {/* Gross Order Revenue */}
        <div className="py-3 flex items-center justify-between">
          <div>
            <span className="font-bold text-slate-800 font-sans block">
              Gross Order Revenue
            </span>
            <span className="text-[11px] text-slate-400 font-sans">
              Total invoiced across all completed orders
            </span>
          </div>
          <span className="font-headline font-bold text-slate-900 text-sm sm:text-base">
            ${breakdown.grossRevenue.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        {/* Platform Service Fees */}
        <div className="py-3 flex items-center justify-between">
          <div>
            <span className="font-bold text-slate-800 font-sans block">
              Platform Service Fees
            </span>
            <span className="text-[11px] text-slate-400 font-sans">
              10% standard specialist tier fee
            </span>
          </div>
          <span className="font-headline font-semibold text-rose-600 text-sm">
            -${breakdown.platformFee.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        {/* Refunds or Adjustments */}
        <div className="py-3 flex items-center justify-between">
          <div>
            <span className="font-bold text-slate-800 font-sans block">
              Refunds or Adjustments
            </span>
            <span className="text-[11px] text-slate-400 font-sans">
              Chargebacks, cancellations, or escrow adjustments
            </span>
          </div>
          <span className="font-headline font-semibold text-slate-500 text-sm">
            ${breakdown.refunds.toFixed(2)}
          </span>
        </div>

        {/* Net Freelancer Earnings */}
        <div className="pt-4 flex items-center justify-between bg-violet-50/30 p-3.5 rounded-2xl border border-violet-100 mt-2">
          <div>
            <span className="font-headline font-extrabold text-violet-950 text-sm sm:text-base block">
              Net Freelancer Earnings
            </span>
            <span className="text-[11px] text-violet-700 font-sans">
              Direct earnings credited to your available balance
            </span>
          </div>
          <span className="font-headline text-xl sm:text-2xl font-extrabold text-emerald-700">
            ${breakdown.netEarnings.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
