"use client";

import {
  CheckCircle2,
  Clock,
  RotateCcw,
  ShoppingBag,
  TrendingUp,
  XCircle,
} from "lucide-react";

export default function AdminOrdersStats({ stats = {} }) {
  const cards = [
    {
      id: "total-orders",
      label: "Total Orders",
      value: (stats.totalOrders || 0).toLocaleString(),
      subtext: `${stats.growthPercentage || "0%"}`,
      isPositive: true,
      icon: ShoppingBag,
      badgeText: "Marketplace Total",
      accentBg: "bg-violet-50 text-violet-700 border-violet-100",
      iconBg: "bg-violet-600 text-white shadow-violet-500/20 shadow-md",
    },
    {
      id: "active-orders",
      label: "Active Orders",
      value: (stats.activeOrders || 0).toLocaleString(),
      subtext: "In progress, delivered & revisions",
      isPositive: true,
      icon: Clock,
      badgeText: "In Execution",
      accentBg: "bg-blue-50 text-blue-700 border-blue-100",
      iconBg: "bg-blue-600 text-white shadow-blue-500/20 shadow-md",
    },
    {
      id: "completed-orders",
      label: "Completed Orders",
      value: (stats.completedOrders || 0).toLocaleString(),
      subtext: "Delivered & escrow released",
      isPositive: true,
      icon: CheckCircle2,
      badgeText: "Successful",
      accentBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      iconBg: "bg-emerald-600 text-white shadow-emerald-500/20 shadow-md",
    },
    {
      id: "cancelled-orders",
      label: "Cancelled Orders",
      value: (stats.cancelledOrders || 0).toLocaleString(),
      subtext: "Refunded or disputed cases",
      isPositive: false,
      icon: XCircle,
      badgeText: "Refunded",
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
            {/* Top row: Label + Icon */}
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

              {/* Numerical value */}
              <div className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight mb-2">
                {card.value}
              </div>
            </div>

            {/* Bottom row: Subtext + Status Tag */}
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
