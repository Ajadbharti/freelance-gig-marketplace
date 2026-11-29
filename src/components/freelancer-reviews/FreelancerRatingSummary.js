"use client";

import { Award, CheckCircle2, ShieldCheck, Sparkles, Star } from "lucide-react";

export default function FreelancerRatingSummary({
  stats,
  selectedStarFilter,
  onSelectStarFilter,
}) {
  const { averageRating, totalReviews, distribution } = stats;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center gap-8">
        
        {/* Left: Big Score & Stars */}
        <div className="flex flex-col items-center justify-center text-center lg:border-r lg:border-slate-100 lg:pr-8 shrink-0 min-w-[200px]">
          <div className="inline-flex items-baseline gap-1">
            <span className="text-5xl sm:text-6xl font-black text-slate-900 font-headline tracking-tight">
              {averageRating?.toFixed(1)}
            </span>
            <span className="text-xl sm:text-2xl font-bold text-slate-400">/ 5.0</span>
          </div>

          {/* Gold Star Icons Row */}
          <div className="flex items-center gap-1.5 mt-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="w-5 h-5 fill-amber-400 text-amber-400 drop-shadow-2xs"
              />
            ))}
          </div>

          <p className="text-xs font-semibold text-slate-500 mt-2">
            Based on <span className="font-bold text-slate-900">{totalReviews}</span> verified client reviews
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>100% Eligible Orders</span>
          </div>
        </div>

        {/* Right: Horizontal Progress Bars Distribution */}
        <div className="flex-1 space-y-2.5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-headline">
              Rating Breakdown
            </h3>
            <span className="text-xs text-slate-400">Click bar to filter</span>
          </div>

          {distribution.map((item) => {
            const isSelected = selectedStarFilter === item.stars;

            return (
              <button
                key={item.stars}
                type="button"
                onClick={() => onSelectStarFilter(isSelected ? null : item.stars)}
                className={`w-full flex items-center gap-3 p-1.5 rounded-xl transition text-left cursor-pointer group ${
                  isSelected
                    ? "bg-violet-50/80 ring-1 ring-violet-400"
                    : "hover:bg-slate-50"
                }`}
              >
                {/* Stars Label */}
                <div className="flex items-center gap-1 w-16 shrink-0 text-xs font-bold text-slate-700">
                  <span>{item.stars}</span>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                  <span className="text-slate-400 font-normal">stars</span>
                </div>

                {/* Progress Bar Track */}
                <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden relative shadow-inner">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.stars === 5
                        ? "bg-amber-400 group-hover:bg-amber-500"
                        : item.stars === 4
                        ? "bg-violet-500 group-hover:bg-violet-600"
                        : item.stars === 3
                        ? "bg-indigo-400 group-hover:bg-indigo-500"
                        : "bg-slate-300"
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>

                {/* Percentage & Count */}
                <div className="w-20 text-right shrink-0 flex items-center justify-end gap-1.5 text-xs">
                  <span className="font-bold text-slate-900">{item.count}</span>
                  <span className="text-slate-400 font-normal">({item.percentage}%)</span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
