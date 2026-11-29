"use client";

import { Award, CheckCircle2, ShieldCheck, Sparkles, Star } from "lucide-react";

export default function FreelancerReviewsHeader({ totalReviews, averageRating }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-200/80">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
            My Reviews
          </h1>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200/80 shadow-2xs">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{averageRating} Rating</span>
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
          See what clients say about your work and track your reputation.
        </p>
      </div>

      {/* Badges / Platform Status */}
      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-50 border border-violet-100 text-violet-800 text-xs font-semibold shadow-2xs">
          <Award className="w-4 h-4 text-violet-600" />
          <span>Top Rated Seller</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-semibold shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Verified Client Reviews</span>
        </div>
      </div>
    </div>
  );
}
