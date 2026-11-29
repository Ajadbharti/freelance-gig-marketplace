"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Flag,
  MessageSquare,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

export default function AdminReviewsStats({ stats }) {
  const cards = [
    {
      id: "total-reviews",
      label: "Total Reviews",
      value: (stats.totalReviews || 24680).toLocaleString(),
      subtext: `${stats.growthPercentage || "+16.2% this quarter"}`,
      isPositive: true,
      icon: MessageSquare,
      badgeText: "Marketplace Feedback",
      accentBg: "bg-violet-50 text-violet-700 border-violet-100",
      iconBg: "bg-violet-600 text-white shadow-violet-500/20 shadow-md",
    },
    {
      id: "average-rating",
      label: "Average Platform Rating",
      value: `${stats.averageRating || 4.86}`,
      subtext: "Out of 5.0 across all orders",
      isPositive: true,
      icon: Star,
      badgeText: "High Satisfaction",
      accentBg: "bg-amber-50 text-amber-800 border-amber-200",
      iconBg: "bg-amber-500 text-white shadow-amber-500/20 shadow-md",
    },
    {
      id: "positive-reviews",
      label: "Positive Reviews (4–5★)",
      value: (stats.positiveReviewsCount || 23210).toLocaleString(),
      subtext: "94.0% client satisfaction score",
      isPositive: true,
      icon: CheckCircle2,
      badgeText: "4 & 5 Stars",
      accentBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      iconBg: "bg-emerald-600 text-white shadow-emerald-500/20 shadow-md",
    },
    {
      id: "reported-reviews",
      label: "Reported Reviews",
      value: (stats.reportedReviewsCount || 42).toString(),
      subtext: "Flagged for administrative review",
      isPositive: false,
      icon: Flag,
      badgeText: "Moderation Queue",
      accentBg: "bg-rose-50 text-rose-700 border-rose-100",
      iconBg: "bg-rose-600 text-white shadow-rose-500/20 shadow-md",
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

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
                  {card.value}
                </span>
                {card.id === "average-rating" && (
                  <span className="text-xs font-bold text-amber-500 flex items-center">
                    ★ / 5.0
                  </span>
                )}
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
