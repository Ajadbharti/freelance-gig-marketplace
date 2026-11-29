"use client";

import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";

export default function AdminFreelancersStats({ stats = {} }) {
  const cards = [
    {
      id: "total",
      label: "Total Freelancers",
      value: (stats.totalFreelancers || 0).toLocaleString(),
      subtext: stats.growthPercentage || "0%",
      isPositive: true,
      icon: Users,
      badgeText: "Platform Pool",
      accentBg: "bg-violet-50 text-violet-700 border-violet-100",
      iconBg: "bg-violet-600 text-white shadow-violet-500/20 shadow-md",
    },
    {
      id: "active",
      label: "Active Freelancers",
      value: (stats.activeFreelancers || 0).toLocaleString(),
      subtext: `${stats.activePercentage || 0}% of total network`,
      isPositive: true,
      icon: UserCheck,
      badgeText: "Accepting Orders",
      accentBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
      iconBg: "bg-emerald-600 text-white shadow-emerald-500/20 shadow-md",
    },
    {
      id: "suspended",
      label: "Suspended Freelancers",
      value: (stats.suspendedFreelancers || 0).toLocaleString(),
      subtext: "Violations & mediation",
      isPositive: false,
      icon: AlertTriangle,
      badgeText: "Under Review",
      accentBg: "bg-amber-50 text-amber-700 border-amber-100",
      iconBg: "bg-amber-600 text-white shadow-amber-500/20 shadow-md",
    },
    {
      id: "verification",
      label: "Pending Verification",
      value: (stats.pendingVerification || 0).toLocaleString(),
      subtext: "Awaiting KYC / Skills audit",
      isPositive: null,
      icon: Clock,
      badgeText: "Action Required",
      accentBg: "bg-blue-50 text-blue-700 border-blue-100",
      iconBg: "bg-blue-600 text-white shadow-blue-500/20 shadow-md",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.id}
            className="group relative bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all duration-200 hover:border-slate-300"
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${card.accentBg}`}
              >
                {card.badgeText}
              </span>

              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.iconBg} group-hover:scale-105 transition-transform`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500">{card.label}</p>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-headline">
                {card.value}
              </h3>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 truncate">{card.subtext}</span>
              {card.isPositive !== null && (
                <span
                  className={`inline-flex items-center gap-0.5 font-bold ${
                    card.isPositive ? "text-emerald-600" : "text-amber-600"
                  }`}
                >
                  <TrendingUp className="w-3 h-3" />
                  <span>{card.isPositive ? "Healthy" : "Attention"}</span>
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
