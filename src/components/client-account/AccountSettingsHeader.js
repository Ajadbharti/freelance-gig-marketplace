"use client";

import { CheckCircle2, ShieldCheck, Sparkles, UserCheck } from "lucide-react";

export default function AccountSettingsHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Verified Client Account · Escrow Enabled</span>
        </div>

        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Account Settings
        </h1>

        <p className="font-sans text-sm sm:text-base text-slate-500 max-w-xl">
          Manage your personal information, security, and account preferences.
        </p>
      </div>

      <div className="hidden sm:flex items-center gap-2 text-xs font-mono font-semibold text-violet-700 bg-violet-50 px-3.5 py-2 rounded-2xl border border-violet-100 self-start sm:self-auto">
        <ShieldCheck className="w-4 h-4 text-violet-600" />
        <span>Bilateral Contract Security Active</span>
      </div>
    </div>
  );
}
