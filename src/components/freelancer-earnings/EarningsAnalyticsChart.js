"use client";

import { useState } from "react";
import { TrendingUp, BarChart3, Calendar, ArrowUpRight } from "lucide-react";
import { ANALYTICS_DATA } from "./earningsData";

export default function EarningsAnalyticsChart() {
  const [activeTab, setActiveTab] = useState("monthly"); // 'weekly' | 'monthly' | 'yearly'

  const currentDataset = ANALYTICS_DATA[activeTab] || ANALYTICS_DATA.monthly;
  const points = currentDataset.points;
  const maxAmount = Math.max(...points.map((p) => p.amount), 1);

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      {/* Top Header & Period Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
              Earnings Analytics
            </h3>
            <span className="text-[10px] font-mono font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md">
              {currentDataset.period}
            </span>
          </div>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Interactive revenue breakdown and velocity across completed milestones.
          </p>
        </div>

        {/* View Toggle Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl self-start sm:self-auto">
          {["weekly", "monthly", "yearly"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition cursor-pointer ${
                activeTab === tab
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab} View
            </button>
          ))}
        </div>
      </div>

      {/* Period Total & Comparison Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
            Total for Selected Period
          </span>
          <p className="font-headline text-2xl font-extrabold text-slate-900">
            ${currentDataset.total.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 self-start sm:self-auto">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          <span>{currentDataset.comparison}</span>
        </div>
      </div>

      {/* Chart Canvas Container */}
      <div className="space-y-2 pt-2">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Amount (USD)</span>
          <span className="text-violet-600 font-bold">
            Peak: ${maxAmount.toLocaleString()}
          </span>
        </div>

        {/* SVG/CSS Bar Chart Grid */}
        <div className="h-56 sm:h-64 w-full flex items-end gap-3 sm:gap-6 pt-6 pb-2 px-2 border-b border-slate-100">
          {points.map((point) => {
            const heightPercent = Math.max(
              Math.round((point.amount / maxAmount) * 100),
              12
            );

            return (
              <div
                key={point.label}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end group"
              >
                {/* Tooltip on hover */}
                <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-mono px-2 py-0.5 rounded-md whitespace-nowrap shadow-md pointer-events-none mb-1">
                  ${point.amount.toLocaleString()}
                </span>

                {/* Animated Gradient Bar */}
                <div
                  style={{ height: `${heightPercent}%` }}
                  className="w-full rounded-2xl bg-gradient-to-t from-violet-600 to-indigo-500 group-hover:from-violet-500 group-hover:to-indigo-400 transition-all duration-300 shadow-sm"
                />

                {/* Label */}
                <span className="text-[11px] font-mono font-semibold text-slate-500 group-hover:text-slate-900 transition">
                  {point.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
