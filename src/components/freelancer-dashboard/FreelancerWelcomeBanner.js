"use client";

import Link from "next/link";
import { ArrowRight, PlusCircle, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

export default function FreelancerWelcomeBanner({
  name = "Alex",
  badge = "Top Rated Pro",
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0b1329] via-[#0f172a] to-violet-950 p-6 sm:p-8 lg:p-10 text-white shadow-xl border border-slate-800">
      {/* Background glow effects */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-16 -bottom-16 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left Welcome Copy */}
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold text-violet-300 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Specialist Workspace · {badge}</span>
          </div>

          <h1 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
            Welcome back, {name}!
          </h1>

          <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
            Track your performance and grow your freelance business.
          </p>
        </div>

        {/* Right Prominent Create New Gig CTA */}
        <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <Link
            href="/dashboard/freelancer/gigs/new"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-sans text-xs sm:text-sm font-semibold shadow-lg shadow-violet-500/25 active:scale-[0.99] transition cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Gig</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
