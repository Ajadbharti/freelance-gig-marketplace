"use client";

import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  Package,
  ShieldAlert,
  ShoppingBag,
  Star,
  UserPlus,
} from "lucide-react";

export default function AdminActivityFeed({ activities = [] }) {
  function getActivityIcon(type) {
    switch (type) {
      case "order":
        return <ShoppingBag className="w-4 h-4 text-violet-600" />;
      case "gig_submission":
        return <Package className="w-4 h-4 text-amber-600" />;
      case "approval":
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case "review":
        return <Star className="w-4 h-4 text-amber-500 fill-amber-400" />;
      case "suspension":
        return <ShieldAlert className="w-4 h-4 text-rose-600" />;
      case "user":
        return <UserPlus className="w-4 h-4 text-indigo-600" />;
      default:
        return <Activity className="w-4 h-4 text-slate-500" />;
    }
  }

  function getActivityBg(type) {
    switch (type) {
      case "order":
        return "bg-violet-50 border-violet-100";
      case "gig_submission":
        return "bg-amber-50 border-amber-100";
      case "approval":
        return "bg-emerald-50 border-emerald-100";
      case "review":
        return "bg-amber-50/50 border-amber-100";
      case "suspension":
        return "bg-rose-50 border-rose-100";
      case "user":
        return "bg-indigo-50 border-indigo-100";
      default:
        return "bg-slate-50 border-slate-100";
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <Activity className="w-5 h-5 text-violet-600" />
            <span>Platform Activity Feed</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time audit log of marketplace events, security flags, and transactions.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200/70">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live Stream
        </span>
      </div>

      {/* Activity Timeline List */}
      <div className="space-y-3.5">
        {activities.map((act) => (
          <div
            key={act.id}
            className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:bg-slate-50 transition flex items-start gap-3"
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border shadow-2xs mt-0.5 ${getActivityBg(
                act.type
              )}`}
            >
              {getActivityIcon(act.type)}
            </div>

            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-slate-900 truncate">
                  {act.title}
                </h4>
                <span className="text-[11px] text-slate-400 font-medium shrink-0">
                  {act.timestamp}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {act.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
