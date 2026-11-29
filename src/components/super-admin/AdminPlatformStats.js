"use client";

import {
  Briefcase,
  DollarSign,
  Package,
  ShoppingBag,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { PLATFORM_STATS } from "./adminOverviewData";

export default function AdminPlatformStats({ stats = PLATFORM_STATS }) {
  function getStatIcon(id) {
    switch (id) {
      case "total-users":
        return <Users className="w-5 h-5 text-violet-600" />;
      case "total-freelancers":
        return <Briefcase className="w-5 h-5 text-indigo-600" />;
      case "total-clients":
        return <UserCheck className="w-5 h-5 text-blue-600" />;
      case "published-gigs":
        return <Package className="w-5 h-5 text-emerald-600" />;
      case "total-orders":
        return <ShoppingBag className="w-5 h-5 text-amber-600" />;
      case "platform-revenue":
        return <DollarSign className="w-5 h-5 text-rose-600" />;
      default:
        return <Users className="w-5 h-5 text-violet-600" />;
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-headline">
              {stat.label}
            </span>
            <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-2xs shrink-0">
              {getStatIcon(stat.id)}
            </div>
          </div>

          <div>
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight block">
              {stat.value}
            </span>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
              <TrendingUp className="w-3 h-3" />
              {stat.change}
            </span>
            <span className="text-[11px] text-slate-400 font-medium truncate max-w-[100px]">
              {stat.comparison}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
