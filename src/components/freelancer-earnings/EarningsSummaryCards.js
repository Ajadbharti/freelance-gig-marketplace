"use client";

import {
  DollarSign,
  Wallet,
  Clock,
  TrendingUp,
  Calendar,
  ShieldCheck,
} from "lucide-react";

export default function EarningsSummaryCards({
  summary,
  onOpenWithdrawal,
}) {
  const cards = [
    {
      id: "total",
      label: "Total Earnings",
      value: `$${summary.totalEarnings.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      comparison: summary.comparisons.total,
      isPositive: true,
      icon: DollarSign,
      color: "text-violet-600 bg-violet-50 border-violet-100",
      accent: "text-violet-700",
    },
    {
      id: "available",
      label: "Available Balance",
      value: `$${summary.availableBalance.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      comparison: summary.comparisons.available,
      isPositive: true,
      icon: Wallet,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accent: "text-emerald-700 font-semibold",
      showWithdrawButton: true,
    },
    {
      id: "pending",
      label: "Pending Payments",
      value: `$${summary.pendingPayments.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      comparison: summary.comparisons.pending,
      isAlert: true,
      icon: Clock,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      accent: "text-amber-800 font-medium",
    },
    {
      id: "month",
      label: "This Month's Earnings",
      value: `$${summary.thisMonthEarnings.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      comparison: summary.comparisons.thisMonth,
      isPositive: true,
      icon: Calendar,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
      accent: "text-indigo-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {cards.map((card) => {
        const IconComponent = card.icon;

        return (
          <div
            key={card.id}
            className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-200 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl border shadow-2xs ${card.color}`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>

                {card.showWithdrawButton && (
                  <button
                    type="button"
                    onClick={onOpenWithdrawal}
                    className="px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 transition cursor-pointer"
                  >
                    Withdraw
                  </button>
                )}
              </div>

              <div className="space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans">
                  {card.label}
                </p>
                <p className="font-headline text-2xl font-extrabold text-slate-900 tracking-tight">
                  {card.value}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 mt-2">
              <span className={`text-[11px] block truncate ${card.accent}`}>
                {card.comparison}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
