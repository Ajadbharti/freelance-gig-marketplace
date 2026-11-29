"use client";

import Link from "next/link";
import { Edit3, ExternalLink, MessageCircle, Star } from "lucide-react";

export default function PublishedReviewCard({
  review,
  onEdit,
}) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs hover:border-violet-300 hover:shadow-md transition-all duration-200 space-y-4">
      
      {/* Top: Gig Info, Order ID & Review Date */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        
        {/* Gig Snippet */}
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={review.gigCover}
            alt={review.gigTitle}
            className="h-11 w-11 rounded-xl object-cover shrink-0 border border-slate-200"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold text-violet-700 bg-violet-50 border border-violet-100 px-2 py-0.5 rounded-md">
                #{review.orderId}
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                {review.package}
              </span>
            </div>
            <Link
              href="/gigs/details"
              className="font-headline text-xs sm:text-sm font-bold text-slate-900 truncate block hover:text-violet-600 transition mt-0.5"
            >
              {review.gigTitle}
            </Link>
          </div>
        </div>

        {/* Review Date */}
        <span className="text-xs text-slate-400 font-mono self-start sm:self-auto shrink-0">
          Reviewed on {review.date}
        </span>
      </div>

      {/* Freelancer & Star Rating Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img
            src={review.freelancer.avatar}
            alt={review.freelancer.name}
            className="h-8 w-8 rounded-full object-cover border border-slate-200"
          />
          <div>
            <span className="font-sans text-xs font-bold text-slate-900 block">
              {review.freelancer.name}
            </span>
            <span className="text-[10px] font-mono text-slate-400 block">
              {review.freelancer.level}
            </span>
          </div>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200/60 self-start sm:self-auto">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3.5 h-3.5 ${
                  star <= review.rating
                    ? "fill-amber-400 text-amber-400"
                    : "fill-slate-200 text-slate-200"
                }`}
              />
            ))}
          </div>
          <span className="font-bold text-xs text-amber-900">
            {review.rating}.0
          </span>
        </div>
      </div>

      {/* Review Content */}
      <div className="space-y-1.5 pt-1">
        <h4 className="font-headline text-sm sm:text-base font-bold text-slate-900 leading-snug">
          {review.title}
        </h4>
        <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
          {review.description}
        </p>
      </div>

      {/* Freelancer Reply (if available) */}
      {review.response && (
        <div className="rounded-2xl border border-violet-100 bg-violet-50/50 p-4 space-y-2 mt-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-violet-600" />
              <span className="font-sans text-xs font-bold text-slate-900">
                Response from {review.freelancer.name}
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              {review.response.date}
            </span>
          </div>
          <p className="font-sans text-xs text-slate-700 italic leading-relaxed">
            &ldquo;{review.response.text}&rdquo;
          </p>
        </div>
      )}

      {/* Card Action Buttons */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
        <Link
          href="/gigs/details"
          className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-violet-600 transition"
        >
          <span>View Gig Page</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        <button
          type="button"
          onClick={() => onEdit(review)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 font-semibold text-slate-700 hover:text-violet-700 transition cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Review</span>
        </button>
      </div>

    </div>
  );
}
