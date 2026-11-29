"use client";

import { Wallet, ShieldCheck, Download, AlertCircle, Building2, CheckCircle2 } from "lucide-react";

export default function PayoutInformationCard({
  payoutInfo,
  onOpenWithdrawal,
}) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center">
            <Wallet className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
              Payout &amp; Withdrawal Status
            </h3>
            <p className="font-sans text-xs text-slate-500">
              Disburse your verified milestone revenue to your linked simulated account.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{payoutInfo.payoutStatus}</span>
        </span>
      </div>

      {/* 3 Metric Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Available Balance */}
        <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 font-sans block">
            Available Balance
          </span>
          <p className="font-headline text-2xl font-extrabold text-emerald-950">
            ${payoutInfo.availableBalance.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
          <span className="text-[11px] text-emerald-700 font-medium block">
            Ready for simulated payout
          </span>
        </div>

        {/* Minimum Threshold */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
            Minimum Payout Threshold
          </span>
          <p className="font-headline text-2xl font-extrabold text-slate-900">
            ${payoutInfo.minimumThreshold.toFixed(2)}
          </p>
          <span className="text-[11px] text-emerald-700 font-semibold block flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>Threshold exceeded</span>
          </span>
        </div>

        {/* Next Eligible Payout */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
            Next Eligible Payout
          </span>
          <p className="font-sans text-xs sm:text-sm font-bold text-slate-800 mt-1">
            {payoutInfo.nextEligibleDate}
          </p>
          <span className="text-[11px] text-slate-500 font-sans block">
            Instant simulated ACH transfer
          </span>
        </div>
      </div>

      {/* Linked Account & Withdraw Action Row */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 text-slate-600 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5 text-violet-600" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
              Default Payout Method
            </span>
            <p className="font-sans text-xs sm:text-sm font-bold text-slate-900">
              {payoutInfo.linkedAccount}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenWithdrawal}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-sans text-xs sm:text-sm font-semibold shadow-md shadow-emerald-500/20 active:scale-[0.99] transition cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Withdraw Funds</span>
        </button>
      </div>

      {/* Sandbox Simulated Disclosure (Strict Requirement) */}
      <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed font-sans">
          <span className="font-bold">Simulated Marketplace Ledger:</span>{" "}
          {payoutInfo.notice}
        </p>
      </div>
    </div>
  );
}
