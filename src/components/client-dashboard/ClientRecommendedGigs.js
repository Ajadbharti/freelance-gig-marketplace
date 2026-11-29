"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

const RECOMMENDED_GIGS = [];

export default function ClientRecommendedGigs() {
  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-violet-700 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personalized For Your Projects</span>
          </div>
          <h2 className="font-headline text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Recommended Gigs
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Services curated based on your past project hires and industry interests.
          </p>
        </div>

        <Link
          href="/gigs"
          className="text-xs font-semibold text-violet-600 hover:text-violet-700 hover:underline transition hidden sm:inline-flex items-center gap-1"
        >
          <span>Explore Marketplace</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Recommended Gigs Container */}
      {RECOMMENDED_GIGS.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RECOMMENDED_GIGS.map((gig) => (
            <Link
              key={gig.id}
              href={`/gigs/${gig.id}`}
              className="group rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="p-4">
                <h3 className="line-clamp-2 text-xs sm:text-sm font-semibold text-slate-900">
                  {gig.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
          <Sparkles className="mx-auto w-6 h-6 text-slate-300" />
          <p className="text-sm font-semibold text-slate-700">No recommended services yet.</p>
          <p className="text-xs text-slate-400">As freelancers publish verified services, top gigs will appear here for you.</p>
        </div>
      )}
    </section>
  );
}
