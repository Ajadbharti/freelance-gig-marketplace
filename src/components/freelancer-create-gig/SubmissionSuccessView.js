"use client";

import Link from "next/link";
import { CheckCircle2, Clock, ShieldCheck, ArrowRight, PlusCircle, Sparkles } from "lucide-react";

export default function SubmissionSuccessView({ gigTitle, onCreateAnother }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 lg:p-12 shadow-xs text-center max-w-3xl mx-auto space-y-6">
      {/* Top Celebratory Badge */}
      <div className="relative inline-flex mb-2">
        <div className="h-20 w-20 rounded-3xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-md">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>

      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>Under Editorial Review</span>
        </span>

        <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Gig Submitted for Approval!
        </h1>

        <p className="font-sans text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          Your new service{" "}
          <span className="font-semibold text-slate-900">
            &ldquo;{gigTitle}&rdquo;
          </span>{" "}
          has been saved and queued for marketplace review.
        </p>
      </div>

      {/* Review Roadmap Steps */}
      <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-left space-y-4 max-w-xl mx-auto">
        <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
          What happens next?
        </h3>

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              ✓
            </div>
            <div>
              <p className="font-bold text-slate-800">1. Automated Content Scan</p>
              <p className="text-xs text-slate-500">
                Media formats, tag validation, and links verified immediately.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 animate-pulse">
              2
            </div>
            <div>
              <p className="font-bold text-slate-800">2. Staff Quality Review</p>
              <p className="text-xs text-slate-500">
                Editorial team checks compliance &amp; deliverables within 12–24 hours.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              3
            </div>
            <div>
              <p className="font-bold text-slate-800">3. Live Marketplace Launch</p>
              <p className="text-xs text-slate-500">
                Your gig will be published and start appearing in client searches.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/dashboard/freelancer/gigs"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm"
        >
          <span>View My Gigs</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <button
          type="button"
          onClick={onCreateAnother}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition cursor-pointer shadow-2xs"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Another Gig</span>
        </button>
      </div>
    </div>
  );
}
