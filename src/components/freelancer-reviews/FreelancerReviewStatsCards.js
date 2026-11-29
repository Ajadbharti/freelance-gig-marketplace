"use client";

import {
  Award,
  CheckCircle,
  MessageSquare,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

export default function FreelancerReviewStatsCards({ stats }) {
  const cards = [
    {
      id: "total",
      label: "Total Reviews",
      value: stats.totalReviews,
      icon: MessageSquare,
      badge: "+8 this month",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      description: "From 48 completed contracts",
    },
    {
      id: "rating",
      label: "Average Rating",
      value: `${stats.averageRating} ★`,
      icon: Star,
      badge: "Top 2% on GigMarket",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200/80",
      description: "Consistent 5.0 score last 90 days",
    },
    {
      id: "fivestar",
      label: "Five-Star Reviews",
      value: stats.fiveStarCount,
      icon: Sparkles,
      badge: `${stats.fiveStarPercentage}% of total`,
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200/80",
      description: "44 satisfied client reviews",
    },
    {
      id: "response",
      label: "Response Rate",
      value: `${stats.responseRate}%`,
      icon: CheckCircle,
      badge: "Fast Responder",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
      description: stats.responseRateTime,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-headline">
                {card.label}
              </span>
              <div className="w-9 h-9 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-violet-600 shadow-2xs">
                <Icon className="w-4 h-4 stroke-[2]" />
              </div>
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
                {card.value}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${card.badgeColor}`}
              >
                {card.badge}
              </span>
              <span className="text-[11px] text-slate-400 font-medium truncate max-w-[120px]">
                {card.description}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
