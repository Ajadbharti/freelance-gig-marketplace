"use client";

import { AlertTriangle, Info, ShieldCheck, Sparkles } from "lucide-react";

export default function AdminPaymentsNotice() {
  return (
    <div className="bg-gradient-to-r from-violet-50 via-indigo-50/70 to-slate-50 rounded-2xl border border-violet-200/90 p-4 sm:p-4.5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
      <div className="flex items-start sm:items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0 shadow-xs shadow-violet-500/20">
          <Info className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 font-headline">
              Demo / Simulated Payment Environment
            </span>
            <span className="bg-violet-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
              Sandbox Mode
            </span>
          </div>
          <p className="text-slate-600 mt-0.5 text-[11px] leading-relaxed">
            All transaction records, escrow settlements, and payout entries on this dashboard are simulated demonstrations for this academic / portfolio project. No real financial currency, bank accounts, or credit cards are charged.
          </p>
        </div>
      </div>

      <div className="shrink-0 flex items-center gap-1.5 text-[11px] text-violet-800 bg-white/80 border border-violet-200 px-3 py-1.5 rounded-xl font-bold shadow-2xs">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        <span>Simulated Escrow Protection</span>
      </div>
    </div>
  );
}
