"use client";

import {
  CheckCircle2,
  Clock,
  Layers,
  Package,
  ShieldAlert,
  Users,
} from "lucide-react";
import { SYSTEM_OVERVIEW } from "./adminOverviewData";

export default function AdminSystemOverview({ system = SYSTEM_OVERVIEW }) {
  const cards = [
    {
      id: "active",
      label: "Active Users",
      value: system.activeUsers.toLocaleString(),
      desc: system.activeUsersLabel,
      icon: Users,
      badge: "Real-time",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    },
    {
      id: "gigs",
      label: "Published Gigs",
      value: system.publishedGigs.toLocaleString(),
      desc: system.publishedGigsLabel,
      icon: Package,
      badge: "Marketplace Live",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200/80",
    },
    {
      id: "approvals",
      label: "Pending Approvals",
      value: system.pendingApprovals,
      desc: system.pendingApprovalsLabel,
      icon: Clock,
      badge: "Action Required",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200/80",
    },
    {
      id: "suspended",
      label: "Suspended Accounts",
      value: system.suspendedAccounts,
      desc: system.suspendedAccountsLabel,
      icon: ShieldAlert,
      badge: "Security Policy",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200/80",
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
      <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-violet-600" />
            <span>System Health & Status Overview</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Key operational health indicators across marketplace nodes and governance rules.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.id}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-headline">
                  {c.label}
                </span>
                <Icon className="w-4 h-4 text-slate-400" />
              </div>

              <div>
                <span className="text-2xl sm:text-3xl font-black text-slate-900 font-headline block">
                  {c.value}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${c.badgeColor}`}
                >
                  {c.badge}
                </span>
                <span className="text-[11px] text-slate-400 font-medium truncate max-w-[120px]">
                  {c.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
