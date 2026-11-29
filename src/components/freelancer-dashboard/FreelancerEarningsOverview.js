"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  Lock,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function FreelancerEarningsOverview({ earnings }) {
  const { showToast } = useToast();
  const [timeFilter, setTimeFilter] = useState("monthly"); // 'weekly' | 'monthly' | 'yearly'

  const chartPoints = earnings.chartData[timeFilter] || earnings.chartData.monthly;
  const maxAmount = Math.max(...chartPoints.map((p) => p.amount), 1);

  function handleWithdraw() {
    showToast(
      `Withdrawal of $${earnings.availableWithdrawal.toLocaleString()}.00 initiated to your linked account!`,
      "success"
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      
      {/* Top Header & Time Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
              Earnings Overview
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              <span>100% Escrow Backed</span>
            </span>
          </div>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Real-time track of your completed milestones, available balance, and pending payouts.
          </p>
        </div>

        {/* Time Filters */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl self-start sm:self-auto">
          {["weekly", "monthly", "yearly"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setTimeFilter(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition cursor-pointer ${
                timeFilter === tab
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Metric Balance Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Total Earnings */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
            Total Earnings
          </span>
          <p className="font-headline text-2xl font-extrabold text-slate-900">
            ${earnings.totalEarnings.toLocaleString()}.00
          </p>
          <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>+18.4% vs last period</span>
          </span>
        </div>

        {/* Pending Escrow */}
        <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/70 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 font-sans block">
              Pending in Escrow
            </span>
            <Lock className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <p className="font-headline text-2xl font-extrabold text-amber-900">
            ${earnings.pendingEscrow.toLocaleString()}.00
          </p>
          <span className="text-[11px] text-amber-700 font-medium">
            3 milestones in active review
          </span>
        </div>

        {/* Available for Withdrawal */}
        <div className="p-4 rounded-2xl bg-violet-50/60 border border-violet-200/80 space-y-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-violet-800 font-sans block">
                Available for Withdrawal
              </span>
              <Wallet className="w-3.5 h-3.5 text-violet-600" />
            </div>
            <p className="font-headline text-2xl font-extrabold text-violet-950">
              ${earnings.availableWithdrawal.toLocaleString()}.00
            </p>
          </div>

          <button
            type="button"
            onClick={handleWithdraw}
            className="w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-2xs transition cursor-pointer mt-1"
          >
            <Download className="w-3 h-3" />
            <span>Withdraw Funds</span>
          </button>
        </div>

      </div>

      {/* Visual Chart Visualization */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>Revenue Breakdown ({timeFilter})</span>
          <span className="text-violet-600 font-bold">Peak: ${maxAmount.toLocaleString()}</span>
        </div>

        {/* Bar Chart Container */}
        <div className="h-48 sm:h-56 w-full flex items-end gap-3 sm:gap-6 pt-6 pb-2 px-2 border-b border-slate-100">
          {chartPoints.map((item) => {
            const heightPercent = Math.max(Math.round((item.amount / maxAmount) * 100), 12);

            return (
              <div
                key={item.label}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
              >
                {/* Tooltip on hover */}
                <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-mono px-2 py-0.5 rounded-md whitespace-nowrap shadow-md pointer-events-none mb-1">
                  ${item.amount.toLocaleString()}
                </span>

                {/* Animated Gradient Bar */}
                <div
                  style={{ height: `${heightPercent}%` }}
                  className="w-full rounded-2xl bg-gradient-to-t from-violet-600 to-indigo-500 group-hover:from-violet-500 group-hover:to-indigo-400 transition-all duration-300 shadow-sm"
                />

                {/* Label */}
                <span className="text-[11px] font-mono font-semibold text-slate-500 group-hover:text-slate-900 transition">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
