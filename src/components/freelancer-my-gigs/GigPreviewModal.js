"use client";

import Link from "next/link";
import { X, Star, Clock, CheckCircle2, ShieldCheck, Edit3, ExternalLink } from "lucide-react";
import { STATUS_CONFIG } from "./gigsData";

export default function GigPreviewModal({ gig, onClose }) {
  if (!gig) return null;

  const statusConfig = STATUS_CONFIG[gig.status] || STATUS_CONFIG.Draft;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}
            >
              <span className={`w-2 h-2 rounded-full ${statusConfig.dot}`} />
              <span>{statusConfig.label}</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">
              ID: {gig.id}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Gig Image Header */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
            <img
              src={gig.cover}
              alt={gig.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-xl text-white text-xs font-semibold">
              Category: {gig.category}
            </div>
          </div>

          {/* Title and Ratings */}
          <div className="space-y-2">
            <h2 className="font-headline text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {gig.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-sans">
              {gig.rating > 0 ? (
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-slate-900">
                    {gig.rating.toFixed(1)}
                  </span>
                  <span>({gig.reviewsCount} client reviews)</span>
                </div>
              ) : (
                <span className="text-emerald-700 font-semibold">
                  ★ Newly approved service
                </span>
              )}

              <div className="flex items-center gap-1 text-slate-600">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{gig.deliveryDays} Days Standard Delivery</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
              About This Service
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {gig.description}
            </p>
          </div>

          {/* Rejection / Note banner if applicable */}
          {gig.rejectionReason && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1">
              <span className="font-bold block">Compliance &amp; Moderation Note:</span>
              <p>{gig.rejectionReason}</p>
            </div>
          )}

          {/* Pricing & Key Metrics Overview */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-violet-50/50 border border-violet-100">
            <div>
              <span className="text-[10px] uppercase font-bold text-violet-800 font-sans block">
                Starting At
              </span>
              <p className="font-headline text-xl font-extrabold text-violet-950">
                ${gig.startingPrice}
              </p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-violet-800 font-sans block">
                Total Orders
              </span>
              <p className="font-mono text-xl font-extrabold text-slate-900">
                {gig.orders}
              </p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-violet-800 font-sans block">
                Total Views
              </span>
              <p className="font-mono text-xl font-extrabold text-slate-900">
                {gig.views.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            Close Preview
          </button>

          <div className="flex items-center gap-2">
            <Link
              href={`/dashboard/freelancer/gigs/new?edit=${gig.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Gig</span>
            </Link>

            {gig.status === "Published" && (
              <Link
                href="/gigs/details"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 text-xs font-semibold transition"
              >
                <span>Live Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
