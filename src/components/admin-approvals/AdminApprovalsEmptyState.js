"use client";

import { CheckCircle2, Clock, RotateCcw, XCircle } from "lucide-react";

export default function AdminApprovalsEmptyState({ activeTab, onResetFilters }) {
  const isPending = activeTab === "Pending";
  const isApproved = activeTab === "Approved";

  return (
    <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 sm:p-12 text-center shadow-xs">
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 border ${
          isPending
            ? "bg-emerald-50 text-emerald-600 border-emerald-100"
            : isApproved
            ? "bg-blue-50 text-blue-600 border-blue-100"
            : "bg-slate-50 text-slate-500 border-slate-200"
        }`}
      >
        {isPending ? (
          <CheckCircle2 className="w-7 h-7" />
        ) : isApproved ? (
          <Clock className="w-7 h-7" />
        ) : (
          <XCircle className="w-7 h-7" />
        )}
      </div>

      <h3 className="font-headline font-bold text-slate-900 text-base sm:text-lg mb-1">
        {isPending
          ? "All Caught Up! No Pending Gigs"
          : isApproved
          ? "No Approved Submissions Found"
          : "No Rejected Submissions Found"}
      </h3>

      <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6">
        {isPending
          ? "There are currently no gig submissions waiting in the moderation review queue. Excellent work keeping the marketplace up to date."
          : "No submissions match your active tab and search criteria. Try adjusting your query or resetting all filters."}
      </p>

      {onResetFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Queue Filters</span>
        </button>
      )}
    </div>
  );
}
