"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";

export default function AdminApprovalsStats({ stats }) {
  const cards = [
    {
      id: "pending",
      label: "Pending Review",
      value: stats.pendingReview.toString(),
      subtext: "Awaiting moderator evaluation",
      isPositive: null,
      icon: Clock,
      badgeText: "Priority Queue",
      accentBg: "bg-amber-50 text-amber-700 border-amber-100",
      iconBg: "bg-amber-600 text-white shadow-amber-500/20 shadow-md",
      highlight: true,
    },
    {
      id: "approved",
      label: "Approved Today",
      value: stats.approvedToday.toString(),
      subtext: "Published to marketplace",
      isPositive: true,
      icon: CheckCircle2,
      badgeText: "Catalog Additions",
      accentBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      iconBg: "bg-emerald-600 text-white shadow-emerald-500/20 shadow-md",
      highlight: false,
    },
    {
      id: "rejected",
      label: "Rejected Today",
      value: stats.rejectedToday.toString(),
      subtext: "Quality & policy violations",
      isPositive: false,
      icon: XCircle,
      badgeText: "Quality Filter",
      accentBg: "bg-rose-50 text-rose-700 border-rose-100",
      iconBg: "bg-rose-600 text-white shadow-rose-500/20 shadow-md",
      highlight: false,
    },
    {
      id: "total",
      label: "Total Reviewed",
      value: stats.totalReviewed.toString(),
      subtext: `Avg review time: ${stats.avgReviewTime}`,
      isPositive: true,
      icon: Sparkles,
      badgeText: "Moderation Velocity",
      accentBg: "bg-violet-50 text-violet-700 border-violet-100",
      iconBg: "bg-violet-600 text-white shadow-violet-500/20 shadow-md",
      highlight: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.id}
            className={`group relative bg-white rounded-2xl border p-5 shadow-xs hover:shadow-md transition-all duration-200 ${
              card.highlight
                ? "border-amber-300 ring-2 ring-amber-100/80 hover:border-amber-400"
                : "border-slate-200/90 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${card.accentBg}`}
              >
                {card.badgeText}
              </span>

              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.iconBg} group-hover:scale-105 transition-transform`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">{card.label}</p>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-headline">
                {card.value}
              </h3>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 truncate">{card.subtext}</span>
              {card.isPositive !== null ? (
                <span
                  className={`inline-flex items-center gap-0.5 font-bold ${
                    card.isPositive ? "text-emerald-600" : "text-slate-600"
                  }`}
                >
                  <TrendingUp className="w-3 h-3" />
                  <span>{card.isPositive ? "Live" : "Enforced"}</span>
                </span>
              ) : (
                <span className="text-amber-600 font-bold animate-pulse">Action Required</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
