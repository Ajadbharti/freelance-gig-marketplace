"use client";

import {
  CreditCard,
  DollarSign,
  Download,
  ExternalLink,
  Lock,
  Receipt,
  ShieldCheck,
} from "lucide-react";

export default function AdminOrderPaymentCard({ order, onOpenPaymentModal }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <CreditCard className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">
              Payment & Escrow Settlement
            </h3>
            <span className="text-[11px] text-slate-400">
              Transaction ID: <strong className="font-mono text-slate-600">{order.financials.transactionId}</strong>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenPaymentModal}
          className="text-xs font-bold text-violet-700 hover:text-violet-900 hover:underline flex items-center gap-1 cursor-pointer"
        >
          <span>View Ledger Details</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3 Metric Cards: Gross, Platform Fee, Net Payout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Total Charged (Gross)
          </span>
          <div className="text-xl font-black text-slate-900 font-headline">
            ${order.financials.orderAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-slate-500 mt-0.5 block">
            Paid by client
          </span>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block mb-1">
            Platform Fee (10%)
          </span>
          <div className="text-xl font-black text-emerald-700 font-headline">
            +${order.financials.platformFee.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-emerald-600/90 mt-0.5 block">
            Marketplace revenue
          </span>
        </div>

        <div className="p-4 rounded-xl bg-violet-50/50 border border-violet-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-violet-800 block mb-1">
            Freelancer Payout (90%)
          </span>
          <div className="text-xl font-black text-violet-700 font-headline">
            ${order.financials.freelancerEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-violet-600/90 mt-0.5 block">
            Net disbursement
          </span>
        </div>
      </div>

      {/* Detailed Meta Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Payment Method
          </span>
          <span className="font-semibold text-slate-800 mt-0.5 block truncate">
            {order.financials.paymentMethod}
          </span>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Payment Status
          </span>
          <span
            className={`inline-flex items-center gap-1 font-bold text-xs mt-0.5 ${
              order.financials.paymentStatus === "Released"
                ? "text-emerald-700"
                : order.financials.paymentStatus === "Refunded"
                ? "text-rose-700"
                : "text-amber-700"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                order.financials.paymentStatus === "Released"
                  ? "bg-emerald-500"
                  : order.financials.paymentStatus === "Refunded"
                  ? "bg-rose-500"
                  : "bg-amber-500"
              }`}
            />
            {order.financials.paymentStatus}
          </span>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Authorization Date
          </span>
          <span className="font-semibold text-slate-800 mt-0.5 block">
            {order.dates.orderDate}
          </span>
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Escrow Protection
          </span>
          <span className="font-semibold text-slate-800 mt-0.5 inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Active Vault
          </span>
        </div>
      </div>
    </div>
  );
}
