"use client";

import {
  Eye,
  MousePointerClick,
  Percent,
  ShoppingBag,
  TrendingUp,
  Sparkles,
} from "lucide-react";

export default function GigsPerformanceOverview({ gigs = [] }) {
  const totalViews = gigs.reduce((acc, g) => acc + (g.views || 0), 0);
  const totalClicks = gigs.reduce((acc, g) => acc + (g.clicks || 0), 0);
  const totalOrders = gigs.reduce((acc, g) => acc + (g.orders || 0), 0);

  // Conversion rate = orders / clicks * 100
  const conversionRate = totalClicks > 0 ? ((totalOrders / totalClicks) * 100).toFixed(1) : "0.0";

  const metrics = [
    {
      id: "views",
      label: "Total Views",
      value: totalViews.toLocaleString(),
      change: "+14.2% vs last month",
      isPositive: true,
      icon: Eye,
      iconColor: "text-violet-600 bg-violet-50 border-violet-100",
    },
    {
      id: "clicks",
      label: "Total Clicks",
      value: totalClicks.toLocaleString(),
      change: "22.5% avg CTR",
      isPositive: true,
      icon: MousePointerClick,
      iconColor: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      id: "conversion",
      label: "Conversion Rate",
      value: `${conversionRate}%`,
      change: "+0.8% benchmark",
      isPositive: true,
      icon: Percent,
      iconColor: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      id: "orders",
      label: "Orders Received",
      value: totalOrders.toLocaleString(),
      change: "Across all published gigs",
      isPositive: true,
      icon: ShoppingBag,
      iconColor: "text-amber-600 bg-amber-50 border-amber-100",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-violet-600 animate-pulse" />
          <h3 className="font-headline text-sm sm:text-base font-bold text-slate-900">
            Performance Overview
          </h3>
          <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
            Last 30 Days
          </span>
        </div>
        <p className="text-xs text-slate-500 font-sans">
          Real-time aggregated engagement and conversion analytics across your active service catalog.
        </p>
      </div>

      {/* 4 Compact Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {metrics.map((m) => {
          const IconComp = m.icon;
          return (
            <div
              key={m.id}
              className="p-3.5 sm:p-4 rounded-2xl bg-slate-50/70 border border-slate-100/90 hover:bg-white hover:border-violet-200 transition-colors duration-150 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans">
                  {m.label}
                </span>
                <div className={`p-1.5 rounded-xl border ${m.iconColor}`}>
                  <IconComp className="w-3.5 h-3.5" />
                </div>
              </div>

              <div>
                <p className="font-headline text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {m.value}
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <TrendingUp className="w-3 h-3 text-emerald-600" />
                  <span className="text-[11px] font-semibold text-emerald-700 truncate">
                    {m.change}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
