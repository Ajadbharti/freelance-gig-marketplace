"use client";

import Link from "next/link";
import { DollarSign, ArrowRight, RotateCcw } from "lucide-react";

export default function EarningsEmptyState({
  isFiltered = false,
  onResetFilters,
}) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 sm:p-12 lg:p-16 text-center shadow-xs flex flex-col items-center justify-center max-w-2xl mx-auto">
      {/* Decorative Icon */}
      <div className="relative mb-5">
        <div className="h-20 w-20 rounded-3xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 shadow-inner">
          <DollarSign className="w-10 h-10" />
        </div>
      </div>

      {/* Heading */}
      <h3 className="font-headline text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
        {isFiltered ? "No Matching Transactions Found" : "No Earnings Yet"}
      </h3>

      {/* Description */}
      <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-md font-sans leading-relaxed">
        {isFiltered
          ? "No ledger records match your active search or date filters. Adjust your criteria or reset filters."
          : "Once you complete client orders and milestones are approved, your earnings will appear here."}
      </p>

      {/* Action CTA */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {isFiltered ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Filters</span>
          </button>
        ) : (
          <Link
            href="/dashboard/freelancer/orders"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-violet-500/20 active:scale-[0.99] transition cursor-pointer"
          >
            <span>View My Orders</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
