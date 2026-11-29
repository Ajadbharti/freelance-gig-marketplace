"use client";

import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  Package,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  XCircle,
} from "lucide-react";

export default function AdminOrderTimeline({ order }) {
  const milestones = order.milestones || [];

  function getStepIcon(stepNumber, status) {
    if (status === "completed") {
      return <Check className="w-4 h-4 text-white" />;
    }
    if (status === "current") {
      return <Clock className="w-4 h-4 text-white animate-pulse" />;
    }
    if (status === "cancelled") {
      return <XCircle className="w-4 h-4 text-white" />;
    }
    if (status === "skipped") {
      return <span className="text-[10px] font-bold text-slate-400">—</span>;
    }
    return <span className="text-xs font-bold text-slate-400">{stepNumber}</span>;
  }

  function getStepNodeStyle(status) {
    switch (status) {
      case "completed":
        return "bg-emerald-600 border-emerald-600 shadow-xs shadow-emerald-500/20";
      case "current":
        return "bg-violet-600 border-violet-600 shadow-md shadow-violet-500/30 ring-4 ring-violet-100";
      case "cancelled":
        return "bg-rose-600 border-rose-600";
      case "skipped":
        return "bg-slate-100 border-slate-200";
      case "pending":
      default:
        return "bg-white border-slate-200";
    }
  }

  function getBadgeStyle(status) {
    switch (status) {
      case "completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "current":
        return "bg-violet-50 text-violet-700 border-violet-200 font-black";
      case "cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "skipped":
        return "bg-slate-100 text-slate-400 border-slate-200";
      default:
        return "bg-slate-50 text-slate-500 border-slate-200";
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <Clock className="w-4 h-4 text-violet-600" />
            <span>Order Milestone Timeline</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time tracking across all 8 project stages from order placement to escrow payout.
          </p>
        </div>

        <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
          Current State: <strong className="text-violet-700">{order.status}</strong>
        </span>
      </div>

      {/* Visual Timeline Track */}
      <div className="relative pl-2 sm:pl-4 space-y-6 before:absolute before:left-5 sm:before:left-7 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
        {milestones.map((item, idx) => {
          const isCurrent = item.status === "current";
          const isCompleted = item.status === "completed";

          return (
            <div key={item.id} className="relative flex items-start gap-4 group">
              {/* Node Circle */}
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center shrink-0 z-10 transition-transform ${getStepNodeStyle(
                  item.status
                )}`}
              >
                {getStepIcon(item.stepNumber, item.status)}
              </div>

              {/* Milestone Details Card */}
              <div
                className={`flex-1 rounded-xl p-3.5 border transition ${
                  isCurrent
                    ? "bg-violet-50/40 border-violet-200 shadow-xs"
                    : isCompleted
                    ? "bg-white border-slate-200/80 hover:bg-slate-50/50"
                    : "bg-slate-50/40 border-slate-100 opacity-75"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Stage {item.stepNumber}
                    </span>
                    <h4
                      className={`text-xs sm:text-sm font-bold ${
                        isCurrent
                          ? "text-violet-900 font-headline"
                          : isCompleted
                          ? "text-slate-900"
                          : "text-slate-500"
                      }`}
                    >
                      {item.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${getBadgeStyle(
                        item.status
                      )}`}
                    >
                      {item.badge}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {item.date}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.summary}
                </p>

                <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                  <span>Responsible Actor:</span>
                  <span className="font-semibold text-slate-700">{item.actor}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
