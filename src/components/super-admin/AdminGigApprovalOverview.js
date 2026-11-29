"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Eye,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminGigApprovalOverview({
  pendingGigs = [],
  onApproveGig,
  onRejectGig,
  onViewGig,
}) {
  const { showToast } = useToast();

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200/80">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline">
                Gig Approval Queue
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200">
                {pendingGigs.length} Awaiting Review
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Review marketplace compliance, pricing fairness, and technical guidelines.
            </p>
          </div>
        </div>

        <Link
          href="/admin/approvals"
          className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:text-violet-900 bg-violet-50 hover:bg-violet-100/80 px-3.5 py-2 rounded-xl transition self-start sm:self-center border border-violet-200/70"
        >
          <span>View All Pending Gigs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Pending Gigs Cards Grid */}
      {pendingGigs.length === 0 ? (
        <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-2">
          <ShieldCheck className="w-8 h-8 text-emerald-500 mx-auto" />
          <h4 className="text-sm font-bold text-slate-900">All Gigs Approved!</h4>
          <p className="text-xs text-slate-500">There are no pending submissions in the queue right now.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {pendingGigs.map((gig) => (
            <div
              key={gig.id}
              className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 hover:border-violet-200 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start gap-3.5">
                <img
                  src={gig.coverImage}
                  alt={gig.title}
                  className="w-20 h-20 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                />

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-100 text-violet-800">
                      {gig.category}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {gig.submittedDate}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1 leading-snug">
                    {gig.title}
                  </h3>

                  {/* Freelancer info */}
                  <div className="flex items-center gap-2 pt-0.5">
                    <img
                      src={gig.freelancer.avatar}
                      alt={gig.freelancer.name}
                      className="w-5 h-5 rounded-full object-cover"
                    />
                    <span className="text-xs font-semibold text-slate-700 truncate">
                      {gig.freelancer.name}
                    </span>
                    <span className="text-slate-300">•</span>
                    <div className="flex items-center gap-0.5 text-[11px] font-bold text-slate-700">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{gig.freelancer.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description snippet & Price */}
              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/60">
                <span className="text-slate-500 font-medium">Starting from:</span>
                <span className="text-sm font-black text-slate-900 font-headline">
                  ${gig.startingPrice}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onViewGig(gig)}
                  className="flex-1 py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-2xs"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  <span>View Details</span>
                </button>

                <button
                  type="button"
                  onClick={() => onApproveGig(gig.id, gig.title)}
                  className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Approve</span>
                </button>

                <button
                  type="button"
                  onClick={() => onRejectGig(gig.id, gig.title)}
                  className="py-2 px-3 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100/80 text-rose-700 text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reject</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
