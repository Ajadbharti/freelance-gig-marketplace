"use client";

import {
  ShoppingBag,
  Bell,
  Clock,
  Send,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

export default function OrdersStatsCards({ orders = [] }) {
  const totalCount = 420 + orders.length; // 420 historical completed + active records
  const newRequestsCount = orders.filter((o) => o.status === "New Request").length;
  const activeCount = orders.filter((o) => o.status === "In Progress").length;
  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;
  const completedCount = 420 + orders.filter((o) => o.status === "Completed").length;

  const stats = [
    {
      id: "total",
      label: "Total Orders",
      value: totalCount,
      comparison: "+8 this month",
      icon: ShoppingBag,
      color: "text-violet-600 bg-violet-50 border-violet-100",
      accent: "text-violet-700",
    },
    {
      id: "new",
      label: "New Orders",
      value: newRequestsCount,
      comparison: newRequestsCount > 0 ? "Action required within 24h" : "No pending requests",
      icon: Bell,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      accent: "text-amber-800",
    },
    {
      id: "active",
      label: "Active Orders",
      value: activeCount,
      comparison: "In ongoing development",
      icon: Clock,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
      accent: "text-indigo-700",
    },
    {
      id: "delivered",
      label: "Delivered Orders",
      value: deliveredCount,
      comparison: "Under client inspection",
      icon: Send,
      color: "text-blue-600 bg-blue-50 border-blue-100",
      accent: "text-blue-700",
    },
    {
      id: "completed",
      label: "Completed Orders",
      value: completedCount,
      comparison: "99.2% on-time milestone rating",
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accent: "text-emerald-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
      {stats.map((card) => {
        const IconComponent = card.icon;

        return (
          <div
            key={card.id}
            className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-200 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl border shadow-2xs ${card.color}`}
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
              <span className={`text-[11px] font-medium block truncate ${card.accent}`}>
                {card.comparison}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
