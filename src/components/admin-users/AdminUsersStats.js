"use client";

import {
  Ban,
  CheckCircle2,
  PauseCircle,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { USER_STATS } from "./adminUsersData";

export default function AdminUsersStats({ stats = USER_STATS }) {
  const cards = [
    {
      id: "total",
      label: "Total Users",
      value: (stats.totalUsers || 0).toLocaleString(),
      icon: Users,
      badge: stats.userGrowth || "0%",
      badgeColor: "bg-violet-50 text-violet-700 border-violet-200/80",
      description: "Across all jurisdictions",
    },
    {
      id: "active",
      label: "Active Users",
      value: (stats.activeUsers || 0).toLocaleString(),
      icon: CheckCircle2,
      badge: `${stats.activePercentage || 100}% Health`,
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      description: "In good standing",
    },
    {
      id: "suspended",
      label: "Suspended Users",
      value: (stats.suspendedUsers || 0).toLocaleString(),
      icon: PauseCircle,
      badge: "Compliance Flag",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200/80",
      description: "Temporary KYC / AML hold",
    },
    {
      id: "blocked",
      label: "Blocked Users",
      value: (stats.blockedUsers || 0).toLocaleString(),
      icon: Ban,
      badge: "Zero Tolerance",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200/80",
      description: "Banned for fraud / terms",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-headline">
                {card.label}
              </span>
              <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-violet-600 shadow-2xs">
                <Icon className="w-5 h-5 stroke-[2]" />
              </div>
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
                {card.value}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${card.badgeColor}`}
              >
                {card.badge}
              </span>
              <span className="text-[11px] text-slate-400 font-medium truncate max-w-[120px]">
                {card.description}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
