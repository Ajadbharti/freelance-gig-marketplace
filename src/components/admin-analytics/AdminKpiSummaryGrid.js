"use client";

import {
  UserPlus,
  CheckCircle,
  Award,
  AlertOctagon,
  TrendingUp,
  Star,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { ADDITIONAL_KPIS_DATA } from "./analyticsData";

export default function AdminKpiSummaryGrid({ kpis = ADDITIONAL_KPIS_DATA }) {
  function getIcon(iconName) {
    switch (iconName) {
      case "UserPlus":
        return <UserPlus className="w-4 h-4 text-violet-600" />;
      case "CheckCircle":
        return <CheckCircle className="w-4 h-4 text-emerald-600" />;
      case "Award":
        return <Award className="w-4 h-4 text-indigo-600" />;
      case "AlertOctagon":
        return <AlertOctagon className="w-4 h-4 text-amber-600" />;
      case "TrendingUp":
        return <TrendingUp className="w-4 h-4 text-blue-600" />;
      case "Star":
        return <Star className="w-4 h-4 text-amber-500 fill-amber-400" />;
      default:
        return <CheckCircle className="w-4 h-4 text-slate-600" />;
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <span>Marketplace Efficiency & Quality KPIs</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Key operational health indicators across moderation, fulfillment, and user satisfaction.
          </p>
        </div>
        <span className="text-[11px] font-bold text-slate-400 self-start sm:self-center">
          Rolling 30-Day Benchmark
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpis.map((kpi) => {
          const isGood = kpi.trend === "up" || kpi.trend === "down_good";

          return (
            <div
              key={kpi.id}
              className="p-4.5 rounded-2xl bg-slate-50/60 border border-slate-200/80 hover:bg-white hover:border-slate-300 hover:shadow-2xs transition-all duration-200 group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-600">
                  {kpi.title}
                </span>
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center ${kpi.bgColor} border border-slate-200/60 group-hover:scale-105 transition-transform`}
                >
                  {getIcon(kpi.icon)}
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-2 mt-1">
                <span className="text-2xl font-black text-slate-900 font-headline">
                  {kpi.value}
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    isGood
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {kpi.trend === "up" ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {kpi.change}
                </span>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                <span>{kpi.detail}</span>
                <span className="text-slate-400">{kpi.period}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
