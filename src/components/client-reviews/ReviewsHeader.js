"use client";

import { Award, ShieldCheck, Sparkles, Star } from "lucide-react";

export default function ReviewsHeader({ totalReviews = 4, pendingCount = 2 }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
      {/* Title & Subtitle */}
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50/80 px-3 py-1 text-xs font-semibold text-violet-700">
          <Star className="w-3.5 h-3.5 fill-violet-600 text-violet-600" />
          <span>Client Feedback Portal · Verified Order Reviews</span>
        </div>

        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          My Reviews
        </h1>

        <p className="font-sans text-sm sm:text-base text-slate-500 max-w-xl">
          Manage your feedback and see the reviews you&apos;ve shared with freelancers to help the GigMarket community thrive.
        </p>
      </div>

      {pendingCount > 0 && (
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs font-sans self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>
            <strong>{pendingCount} Completed Orders</strong> awaiting your review
          </span>
        </div>
      )}
    </div>
  );
}
