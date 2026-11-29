"use client";

import { AlertCircle, Award, CheckCircle2, Clock, MessageSquare, Star } from "lucide-react";

export default function ReviewStatsCards({
  totalReviews = 4,
  averageRating = 4.8,
  pendingCount = 2,
}) {
  const cards = [
    {
      id: "total",
      label: "Total Reviews",
      value: totalReviews,
      badge: "Published",
      badgeColor: "text-slate-700 bg-slate-100 border-slate-200",
      icon: Award,
      iconColor: "text-violet-600 bg-violet-50 border-violet-100",
      subtext: "Lifetime reviews shared",
    },
    {
      id: "average",
      label: "Average Rating Given",
      value: `${averageRating.toFixed(1)} ★`,
      badge: "Quality Score",
      badgeColor: "text-amber-700 bg-amber-50 border-amber-200/60",
      icon: Star,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
      subtext: "Across completed projects",
    },
    {
      id: "pending",
      label: "Pending Reviews",
      value: pendingCount,
      badge: pendingCount > 0 ? "Action Required" : "All Caught Up",
      badgeColor:
        pendingCount > 0
          ? "text-amber-800 bg-amber-50 border-amber-300"
          : "text-emerald-700 bg-emerald-50 border-emerald-200",
      icon: Clock,
      iconColor:
        pendingCount > 0
          ? "text-amber-600 bg-amber-50 border-amber-100"
          : "text-emerald-600 bg-emerald-50 border-emerald-100",
      subtext: "Eligible completed contracts",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
      {cards.map((card) => {
        const IconComponent = card.icon;

        return (
          <div
            key={card.id}
            className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-200 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border shadow-2xs ${card.iconColor}`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>

                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border font-sans ${card.badgeColor}`}
                >
                  {card.badge}
                </span>
              </div>

              <div className="space-y-1 pt-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
                  {card.label}
                </p>
                <p className="font-headline text-3xl font-extrabold text-slate-900 tracking-tight">
                  {card.value}
                </p>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-100 mt-3">
              {card.subtext}
            </p>
          </div>
        );
      })}
    </div>
  );
}
