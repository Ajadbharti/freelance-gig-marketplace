"use client";

import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Layers,
  Star,
  TrendingUp,
} from "lucide-react";

export default function FreelancerStatsCards({ stats = [] }) {
  function getIcon(id) {
    switch (id) {
      case "total-gigs":
        return { icon: Briefcase, color: "text-violet-600 bg-violet-50 border-violet-100" };
      case "active-gigs":
        return { icon: Layers, color: "text-indigo-600 bg-indigo-50 border-indigo-100" };
      case "pending-orders":
        return { icon: Clock, color: "text-amber-600 bg-amber-50 border-amber-100" };
      case "completed-orders":
        return { icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50 border-emerald-100" };
      case "total-earnings":
        return { icon: DollarSign, color: "text-emerald-600 bg-emerald-50 border-emerald-100" };
      case "average-rating":
        return { icon: Star, color: "text-amber-600 bg-amber-50 border-amber-100" };
      default:
        return { icon: TrendingUp, color: "text-slate-600 bg-slate-50 border-slate-100" };
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5">
      {stats.map((card) => {
        const { icon: IconComponent, color } = getIcon(card.id);

        return (
          <div
            key={card.id}
            className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-200 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl border shadow-2xs ${color}`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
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
              <span
                className={`text-[11px] font-medium block truncate ${
                  card.isAlert
                    ? "text-amber-700 font-bold"
                    : card.isPositive
                    ? "text-emerald-700 font-semibold"
                    : "text-slate-500"
                }`}
              >
                {card.comparison}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
