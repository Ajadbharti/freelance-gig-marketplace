"use client";

import {
  Activity,
  CheckCircle2,
  Clock,
  Globe,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { SUPER_ADMIN_PROFILE } from "./adminOverviewData";

export default function AdminWelcomeBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-sm">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-10 w-64 h-64 rounded-full bg-indigo-500/15 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs font-bold backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-violet-400" />
              <span>SUPER ADMIN CONSOLE</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE PRODUCTION</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black font-headline tracking-tight">
            Welcome Back, Super Admin
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl">
            Monitor and manage your entire GigMarket marketplace from one place.
          </p>
        </div>

        {/* Quick Health & Telemetry Pill */}
        <div className="bg-white/10 border border-white/15 backdrop-blur-md rounded-2xl p-4 shrink-0 flex items-center gap-4 text-xs">
          <div className="w-10 h-10 rounded-xl bg-violet-600/40 border border-violet-400/30 flex items-center justify-center text-violet-300">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-300 block font-medium">System Telemetry</span>
            <span className="font-bold text-white block text-sm">99.98% Uptime</span>
            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-3 h-3" />
              Database & Escrow Healthy
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
