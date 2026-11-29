"use client";

import { Check, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function OrderTimeline({ timeline = [] }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Order Progress Timeline
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Stage-by-stage contract lifecycle backed by GigMarket bilateral escrow.
          </p>
        </div>

        <span className="text-xs font-mono font-semibold text-violet-700 bg-violet-50 px-2.5 py-1 rounded-xl">
          Stage 3 of 5 Active
        </span>
      </div>

      {/* Horizontal / Responsive Step Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
        {timeline.map((stage, idx) => {
          const isDone = stage.completed && !stage.current;
          const isCurrent = stage.current;
          const isPending = !stage.completed && !stage.current;

          return (
            <div
              key={stage.step}
              className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 relative ${
                isCurrent
                  ? "border-violet-300 bg-violet-50/40 shadow-sm ring-2 ring-violet-500/20"
                  : isDone
                  ? "border-slate-200 bg-slate-50/60"
                  : "border-slate-100 bg-white opacity-60"
              }`}
            >
              <div className="space-y-2">
                {/* Circle Icon Badge */}
                <div className="flex items-center justify-between">
                  <div
                    className={`h-8 w-8 rounded-xl flex items-center justify-center text-xs font-bold ${
                      isDone
                        ? "bg-emerald-500 text-white"
                        : isCurrent
                        ? "bg-violet-600 text-white animate-pulse"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {isDone ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <span>{stage.step}</span>
                    )}
                  </div>

                  {isCurrent && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-violet-600 text-white font-mono">
                      ACTIVE
                    </span>
                  )}
                </div>

                {/* Stage Title */}
                <div>
                  <h4
                    className={`font-headline text-xs sm:text-sm font-bold leading-tight ${
                      isCurrent
                        ? "text-violet-950 font-extrabold"
                        : isDone
                        ? "text-slate-900"
                        : "text-slate-400"
                    }`}
                  >
                    {stage.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {stage.desc}
                  </p>
                </div>
              </div>

              {/* Timestamp */}
              <div className="pt-2 border-t border-slate-200/60 text-[10px] font-mono text-slate-400">
                {stage.timestamp}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
