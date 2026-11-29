"use client";

import { Activity, Users, Package, ShieldAlert, ArrowUpRight } from "lucide-react";

export default function AdminLogsStats({ stats }) {
  if (!stats) return null;

  const cards = [
    {
      id: "total",
      title: "Total Activities",
      value: stats.totalActivities.toLocaleString(),
      subtitle: "Logged across platform",
      icon: Activity,
      iconColor: "text-violet-600",
      iconBg: "bg-violet-50 border-violet-100",
      accentBorder: "hover:border-violet-300",
    },
    {
      id: "users",
      title: "User Management Actions",
      value: stats.userActions.toLocaleString(),
      subtitle: "Suspensions & role audits",
      icon: Users,
      iconColor: "text-indigo-600",
      iconBg: "bg-indigo-50 border-indigo-100",
      accentBorder: "hover:border-indigo-300",
    },
    {
      id: "gigs",
      title: "Gig Management Actions",
      value: stats.gigActions.toLocaleString(),
      subtitle: "Approvals & rejections",
      icon: Package,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50 border-blue-100",
      accentBorder: "hover:border-blue-300",
    },
    {
      id: "security",
      title: "Security Events",
      value: stats.securityEvents.toLocaleString(),
      subtitle: "Auth & sensitive triggers",
      icon: ShieldAlert,
      iconColor: "text-amber-600",
      iconBg: "bg-amber-50 border-amber-200",
      accentBorder: "hover:border-amber-300",
      badge: "High Attention",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const IconComponent = card.icon;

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
              {card.badge && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${card.badgeColor}`}
                >
                  {card.badge}
                </span>
              )}
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400 font-medium">
              <span>{card.subtitle}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
