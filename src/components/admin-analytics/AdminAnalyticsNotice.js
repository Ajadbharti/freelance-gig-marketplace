"use client";

import { Info, ShieldCheck, Database, Sparkles } from "lucide-react";

export default function AdminAnalyticsNotice() {
  return (
    <div className="bg-gradient-to-r from-violet-50 via-indigo-50/70 to-slate-50 rounded-2xl border border-violet-200/90 p-4 sm:p-4.5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
      <div className="flex items-start sm:items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0 shadow-xs shadow-violet-500/20">
          <Info className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-slate-900 font-headline">
              Simulated Telemetry & Analytics Environment
            </span>
            <span className="bg-violet-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
              Demo Metrics
            </span>
          </div>
          <p className="text-slate-600 mt-0.5 text-[11px] leading-relaxed">
            Revenue figures, conversion funnels, and payment distributions displayed below are generated from sandbox operational datasets for visual preview. They clearly model live marketplace metrics without touching actual bank accounts.
          </p>
        </div>
      </div>

      <div className="shrink-0 flex items-center gap-1.5 text-[11px] text-violet-800 bg-white/90 border border-violet-200 px-3 py-1.5 rounded-xl font-bold shadow-2xs">
        <Database className="w-3.5 h-3.5 text-violet-600" />
        <span>Calculated from Mock DB</span>
      </div>
    </div>
  );
}
