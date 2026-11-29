"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  DollarSign,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from "lucide-react";

export default function AdminPaymentsStats({ stats }) {
  const cards = [
    {
      id: "total-volume",
      label: "Total Transaction Volume",
      value: `$${(stats.totalVolume || 2485200).toLocaleString("en-US", { minimumFractionDigits: 0 })}`,
      subtext: `${stats.growthPercentage || "+22.4% vs last month"}`,
      isPositive: true,
      icon: DollarSign,
      badgeText: "Gross Volume",
      accentBg: "bg-violet-50 text-violet-700 border-violet-100",
      iconBg: "bg-violet-600 text-white shadow-violet-500/20 shadow-md",
    },
    {
      id: "platform-revenue",
      label: "Platform Revenue",
      value: `$${(stats.platformRevenue || 248520).toLocaleString("en-US", { minimumFractionDigits: 0 })}`,
      subtext: "10% marketplace commission rate",
      isPositive: true,
      icon: TrendingUp,
      badgeText: "Net Revenue",
      accentBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      iconBg: "bg-emerald-600 text-white shadow-emerald-500/20 shadow-md",
    },
    {
      id: "freelancer-earnings",
      label: "Freelancer Earnings",
      value: `$${(stats.freelancerEarnings || 2236680).toLocaleString("en-US", { minimumFractionDigits: 0 })}`,
      subtext: "90% net specialist payouts",
      isPositive: true,
      icon: ShieldCheck,
      badgeText: "Specialist Payouts",
      accentBg: "bg-blue-50 text-blue-700 border-blue-100",
      iconBg: "bg-blue-600 text-white shadow-blue-500/20 shadow-md",
    },
    {
      id: "successful-txns",
      label: "Successful Transactions",
      value: (stats.successfulTransactions || 14820).toLocaleString(),
      subtext: `${stats.successRate || "98.6%"} overall settlement rate`,
      isPositive: true,
      icon: CheckCircle2,
      badgeText: "Settled",
      accentBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      iconBg: "bg-emerald-600 text-white shadow-emerald-500/20 shadow-md",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {cards.map((card) => {
        const IconComponent = card.icon;
        return (
          <div
            key={card.id}
            className="group relative bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-violet-200 transition-all duration-200 flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-slate-500 tracking-wide uppercase">
                  {card.label}
                </span>
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shrink-0 ${card.iconBg}`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
              </div>

              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight mb-2">
                {card.value}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
              <span className="text-slate-500 text-[11px] truncate mr-2">
                {card.subtext}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 border ${card.accentBg}`}
              >
                {card.badgeText}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
