"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Clock,
  Layers,
  ShoppingBag,
  Users,
  Zap,
} from "lucide-react";

export default function AdminQuickActions({ onActionClick }) {
  const actions = [
    {
      id: "users",
      title: "Manage Users",
      desc: "Audit freelancers, clients, KYC status & accounts.",
      icon: Users,
      href: "/admin/users",
      bgHover: "hover:border-violet-300",
      iconColor: "text-violet-600 bg-violet-50",
    },
    {
      id: "approvals",
      title: "Review Pending Gigs",
      desc: "Inspect 12 pending service submissions in queue.",
      icon: Clock,
      href: "/admin/approvals",
      bgHover: "hover:border-amber-300",
      iconColor: "text-amber-600 bg-amber-50",
    },
    {
      id: "categories",
      title: "Manage Categories",
      desc: "Configure 12 service verticals, subcategories & tags.",
      icon: Layers,
      href: "/admin/categories",
      bgHover: "hover:border-indigo-300",
      iconColor: "text-indigo-600 bg-indigo-50",
    },
    {
      id: "orders",
      title: "View Orders",
      desc: "Review active contracts, dispute logs & milestones.",
      icon: ShoppingBag,
      href: "/admin/orders",
      bgHover: "hover:border-emerald-300",
      iconColor: "text-emerald-600 bg-emerald-50",
    },
    {
      id: "reports",
      title: "View Reports",
      desc: "Platform telemetry, retention metrics & financial reports.",
      icon: BarChart3,
      href: "/admin/analytics",
      bgHover: "hover:border-blue-300",
      iconColor: "text-blue-600 bg-blue-50",
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <Zap className="w-5 h-5 text-violet-600" />
            <span>Admin Quick Actions</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Frequent management shortcuts and marketplace governance tools.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => onActionClick?.(act.id)}
              className={`p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 ${act.bgHover} hover:bg-white hover:shadow-xs transition-all text-left flex flex-col justify-between space-y-3 cursor-pointer group`}
            >
              <div className="flex items-center justify-between">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-slate-200/70 shadow-2xs ${act.iconColor}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 group-hover:text-violet-700 transition">
                  {act.title}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug line-clamp-2">
                  {act.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
