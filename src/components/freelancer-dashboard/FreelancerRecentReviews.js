"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function FreelancerRecentReviews({ reviews = [] }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <h3 className="font-headline text-sm sm:text-base font-bold text-slate-900">
            Recent Reviews
          </h3>
        </div>

        <Link
          href="/reviews"
          className="text-xs font-semibold text-violet-700 hover:underline"
        >
          View All Reviews
        </Link>
      </div>

      {/* Reviews List */}
      <div className="divide-y divide-slate-100 space-y-1">
        {reviews.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">
            No client reviews yet. Reviews will appear here after orders are completed.
          </div>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="py-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={rev.avatar}
                  alt={rev.clientName}
                  className="h-8 w-8 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="font-sans text-xs font-bold text-slate-900 truncate">
                    {rev.clientName}
                  </h4>
                  <span className="text-[10px] text-slate-400 block truncate">
                    {rev.clientCompany}
                  </span>
                </div>
              </div>

              {/* Star rating */}
              <div className="flex items-center gap-0.5 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200/60 shrink-0">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-3 h-3 ${
                      s <= rev.rating
                        ? "fill-amber-400 text-amber-400"
                        : "fill-slate-200 text-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="font-sans text-xs text-slate-600 leading-relaxed italic">
              &ldquo;{rev.description}&rdquo;
            </p>

            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span className="truncate pr-2">Gig: {rev.gigTitle}</span>
              <span className="shrink-0">{rev.date}</span>
            </div>
          </div>
        ))
        )}
      </div>
    </div>
  );
}
