"use client";

import { DollarSign, ShoppingBag, Users, Percent, TrendingUp, TrendingDown } from "lucide-react";

export default function AdminAnalyticsKeyStats({ stats }) {
  if (!stats) return null;

  const cards = [
    {
      id: "revenue",
      title: "Total Revenue",
      value: stats.revenueFormatted,
      growth: stats.revenueGrowth,
      isPositive: true,
      comparison: stats.comparisonLabel,
      icon: DollarSign,
      iconColor: "text-violet-600",
      iconBg: "bg-violet-50 border-violet-100",
      accentBorder: "hover:border-violet-300",
      sparkline: [28, 32, 30, 42, 38, 52, 48, 64, 60, 78, 85, 92],
    },
    {
      id: "orders",
      title: "Total Orders",
      value: stats.ordersFormatted,
      growth: stats.ordersGrowth,
      isPositive: true,
      comparison: stats.comparisonLabel,
      icon: ShoppingBag,
      iconColor: "text-indigo-600",
      iconBg: "bg-indigo-50 border-indigo-100",
      accentBorder: "hover:border-indigo-300",
      sparkline: [35, 38, 42, 40, 48, 45, 54, 52, 60, 68, 72, 79],
    },
    {
      id: "users",
      title: "Total Users",
      value: stats.usersFormatted,
      growth: stats.usersGrowth,
      isPositive: true,
      comparison: stats.comparisonLabel,
      icon: Users,
      iconColor: "text-sky-600",
      iconBg: "bg-sky-50 border-sky-100",
      accentBorder: "hover:border-sky-300",
      sparkline: [20, 22, 28, 30, 35, 40, 44, 48, 55, 62, 70, 80],
    },
    {
      id: "conversion",
      title: "Marketplace Conversion Rate",
      value: stats.conversionFormatted,
      growth: stats.conversionGrowth,
      isPositive: true,
      comparison: stats.comparisonLabel,
      icon: Percent,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-50 border-emerald-100",
      accentBorder: "hover:border-emerald-300",
      sparkline: [40, 42, 39, 44, 43, 46, 45, 48, 47, 50, 49, 52],
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const IconComponent = card.icon;
        const maxVal = Math.max(...card.sparkline);
        const minVal = Math.min(...card.sparkline);
        const range = maxVal - minVal || 1;

        // Generate SVG points for mini sparkline
        const sparklinePoints = card.sparkline
          .map((v, i) => {
            const x = (i / (card.sparkline.length - 1)) * 90;
            const y = 30 - ((v - minVal) / range) * 24;
            return `${x},${y}`;
          })
          .join(" ");

        return (
          <div
            key={card.id}
            className={`bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs transition-all duration-200 ${card.accentBorder} hover:shadow-xs group`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {card.title}
              </span>
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center ${card.iconBg} ${card.iconColor} shadow-2xs group-hover:scale-105 transition-transform`}
              >
                <IconComponent className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
                {card.value}
              </span>
              {/* Mini Sparkline */}
              <div className="w-20 h-8 shrink-0">
                <svg
                  viewBox="0 0 90 32"
                  className="w-full h-full overflow-visible"
                  fill="none"
                >
                  <polyline
                    points={sparklinePoints}
                    fill="none"
                    stroke={card.id === "revenue" ? "#7c3aed" : card.id === "orders" ? "#4f46e5" : card.id === "users" ? "#0284c7" : "#10b981"}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-xs">
              <span
                className={`inline-flex items-center gap-0.5 font-bold px-2 py-0.5 rounded-full text-[11px] ${
                  card.isPositive
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {card.isPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {card.growth}
              </span>
              <span className="text-[11px] text-slate-400 font-medium truncate">
                {card.comparison}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
