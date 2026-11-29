"use client";

import Link from "next/link";
import { Edit3, Eye, MousePointerClick, PlusCircle, ShoppingBag } from "lucide-react";

export default function FreelancerActiveGigs({ gigs = [] }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            My Active Gigs ({gigs.length})
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Active service listings, visitor impressions, and conversion rates.
          </p>
        </div>

        <Link
          href="/dashboard/freelancer/gigs/new"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 hover:text-violet-900 hover:underline"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>Add New Service</span>
        </Link>
      </div>

      {/* Gigs Grid */}
      {gigs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center space-y-3">
          <ShoppingBag className="mx-auto w-8 h-8 text-slate-300" />
          <p className="text-sm font-semibold text-slate-700">No gigs created yet.</p>
          <p className="text-xs text-slate-400">Create your first service listing to start offering freelance packages.</p>
          <Link
            href="/freelancer/gigs/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700 transition"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Create Your First Gig</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {gigs.map((gig) => (
          <div
            key={gig.id}
            className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs hover:border-violet-300 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Cover Image & Active Pill */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={gig.cover}
                  alt={gig.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-emerald-950/80 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-mono font-bold text-emerald-400 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{gig.status}</span>
                </span>
              </div>

              {/* Body */}
              <div className="p-4 space-y-3">
                <h4 className="font-headline text-xs sm:text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                  {gig.title}
                </h4>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-1 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block font-sans">
                      Views
                    </span>
                    <span className="font-mono font-bold text-slate-800 text-xs">
                      {gig.views}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block font-sans">
                      Clicks
                    </span>
                    <span className="font-mono font-bold text-slate-800 text-xs">
                      {gig.clicks}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block font-sans">
                      Orders
                    </span>
                    <span className="font-mono font-bold text-emerald-700 text-xs">
                      {gig.orders}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 pt-0 flex items-center justify-between border-t border-slate-100 mt-2">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 font-sans block leading-none">
                  Starts at
                </span>
                <span className="font-headline text-base font-extrabold text-violet-900">
                  ${gig.startingPrice}
                </span>
              </div>

              <Link
                href="/dashboard/freelancer/gigs/new"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
              >
                <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                <span>Edit Gig</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
