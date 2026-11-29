"use client";

import Link from "next/link";
import { CheckCircle2, Clock, Sparkles, Star } from "lucide-react";

export default function PendingReviewCard({
  item,
  onLeaveReview,
}) {
  return (
    <div className="rounded-3xl border border-amber-200/90 bg-amber-50/20 p-5 sm:p-6 shadow-xs hover:border-amber-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between space-y-4">
      
      {/* Top: Order Info & Status Badge */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-amber-800 bg-amber-100/70 border border-amber-200 px-2.5 py-0.5 rounded-md">
              #{item.orderId}
            </span>
            <span className="text-[11px] font-mono text-slate-500 font-semibold">
              {item.package}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            <span>Completed</span>
          </span>
        </div>

        {/* Gig Thumbnail & Title */}
        <div className="flex items-start gap-3.5">
          <img
            src={item.gigCover}
            alt={item.gigTitle}
            className="h-14 w-14 rounded-2xl object-cover shrink-0 border border-slate-200"
          />
          <div className="min-w-0 space-y-1">
            <h4 className="font-headline text-sm font-bold text-slate-900 leading-snug line-clamp-2">
              {item.gigTitle}
            </h4>

            {/* Freelancer info */}
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <img
                src={item.freelancer.avatar}
                alt={item.freelancer.name}
                className="h-5 w-5 rounded-full object-cover border border-slate-200"
              />
              <span>{item.freelancer.name}</span>
              <span className="text-slate-300">·</span>
              <span className="text-[10px] font-mono text-slate-400">{item.freelancer.level}</span>
            </div>
          </div>
        </div>

        {/* Completion Date Note */}
        <div className="p-3 rounded-2xl bg-white border border-amber-200/60 text-xs text-slate-600 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-slate-500">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Completed on <strong>{item.completedDate}</strong></span>
          </span>
          <span className="text-[11px] text-amber-800 font-medium">Eligible until {item.eligibleUntil}</span>
        </div>
      </div>

      {/* Action CTA Button */}
      <button
        type="button"
        onClick={() => onLeaveReview(item)}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-sans text-xs sm:text-sm font-semibold shadow-md shadow-violet-500/20 hover:from-violet-700 hover:to-indigo-700 active:scale-[0.99] transition cursor-pointer"
      >
        <Star className="w-4 h-4 fill-white" />
        <span>Leave a Review</span>
      </button>

    </div>
  );
}
