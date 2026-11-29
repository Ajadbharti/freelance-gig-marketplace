"use client";

import {
  Award,
  CheckCircle2,
  LineChart,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";

export default function FreelancerReviewPerformance({ stats }) {
  const { performanceTrends, reputationHighlights } = stats;

  // Max reviews in trends for scaling bar heights
  const maxReviews = Math.max(...performanceTrends.map((t) => t.reviews), 12);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900 font-headline tracking-tight flex items-center gap-2">
            <LineChart className="w-5 h-5 text-violet-600" />
            <span>Review Performance & Trends</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor client satisfaction velocity, monthly feedback volume, and rating stability.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-bold shrink-0 self-start sm:self-center shadow-2xs">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          <span>+0.2 Avg Rating vs Previous Period</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Monthly Volume & Rating Trends Bars */}
        <div className="lg:col-span-7 bg-slate-50/70 border border-slate-200/70 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-headline">
              Reviews Received Per Month
            </span>
            <div className="flex items-center gap-3 text-[11px] text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-violet-600" />
                Review Count
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                Avg Rating
              </span>
            </div>
          </div>

          {/* Bar Chart Container */}
          <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-36 pt-4 pb-1 border-b border-slate-200">
            {performanceTrends.map((pt) => {
              const heightPercent = Math.round((pt.reviews / maxReviews) * 100);

              return (
                <div key={pt.month} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                  {/* Rating Tag */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded shadow-2xs">
                    {pt.rating}★
                  </div>

                  {/* Volume Bar */}
                  <div className="w-full max-w-[36px] bg-slate-200/80 rounded-t-lg relative flex items-end justify-center overflow-hidden transition-all group-hover:bg-slate-300" style={{ height: `${heightPercent}%` }}>
                    <div
                      className="w-full bg-gradient-to-t from-violet-600 to-indigo-500 rounded-t-lg transition-all duration-300"
                      style={{ height: "100%" }}
                    />
                    <span className="absolute top-1 text-[10px] font-black text-white/90">
                      {pt.reviews}
                    </span>
                  </div>

                  {/* Month Label */}
                  <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900 transition">
                    {pt.month}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-3 text-[11px] text-slate-400">
            <span>Past 6 months activity</span>
            <span>Total 48 reviews tracked</span>
          </div>
        </div>

        {/* Right: Reputation & Improvement Highlights */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          {reputationHighlights.map((hl, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:border-violet-200 transition"
            >
              <span className="text-[11px] font-semibold text-slate-500 block truncate">
                {hl.label}
              </span>
              <span className="text-lg font-black text-slate-900 font-headline block mt-1">
                {hl.value}
              </span>
              <div className="flex items-center gap-1 mt-1 text-[11px] font-semibold text-violet-700">
                <Sparkles className="w-3 h-3 text-violet-500" />
                <span className="truncate">{hl.change}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
