"use client";

import { useState } from "react";
import { AlertCircle, RotateCcw, Send, X, XCircle } from "lucide-react";

export default function AdminReviewFeedbackModal({
  isOpen,
  onClose,
  submission,
  actionType, // 'reject' | 'changes'
  onSubmit,
}) {
  const [reason, setReason] = useState("incomplete_deliverables");
  const [feedback, setFeedback] = useState("");

  if (!isOpen || !submission) return null;

  const isReject = actionType === "reject";

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(submission.id, actionType, { reason, feedback });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 animate-in zoom-in-95 duration-200 my-8">
        {/* Header */}
        <div
          className={`px-6 py-4.5 border-b flex items-center justify-between ${
            isReject
              ? "bg-rose-50/80 border-rose-100 text-rose-900"
              : "bg-blue-50/80 border-blue-100 text-blue-900"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center text-white ${
                isReject ? "bg-rose-600" : "bg-blue-600"
              } shadow-md`}
            >
              {isReject ? <XCircle className="w-5 h-5" /> : <RotateCcw className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-headline font-black text-sm sm:text-base">
                {isReject ? "Reject Gig Submission" : "Request Changes from Freelancer"}
              </h3>
              <p className="text-[11px] opacity-80 truncate max-w-[240px]">
                Target: {submission.title} ({submission.id})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-xl hover:bg-black/5 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <p className="text-slate-600 leading-relaxed">
            {isReject
              ? "Rejecting this submission will notify the freelancer that their gig does not meet marketplace standards and cannot be published in its current form."
              : "Requesting changes will return this submission to the freelancer with actionable feedback so they can amend deliverables and resubmit."}
          </p>

          {/* Reason Input */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Moderation Reason</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:ring-2 focus:ring-violet-500/20"
            >
              <option value="incomplete_deliverables">Vague or Incomplete Scope & Deliverables</option>
              <option value="low_quality_images">Low Resolution or Irrelevant Portfolio Media</option>
              <option value="misleading_pricing">Unrealistic Pricing or Inappropriate Package Tiers</option>
              <option value="prohibited_terms">Prohibited Terms of Service or Off-Platform Dealing</option>
              <option value="plagiarism_duplicate">Duplicate Listing / Unoriginal Text or Code</option>
              <option value="category_mismatch">Incorrect Category or Misleading Search Tags</option>
            </select>
          </div>

          {/* Feedback Message */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">
              Guidance & Feedback Message <span className="text-slate-400 font-normal">(Sent to Specialist)</span>
            </label>
            <textarea
              rows={4}
              required
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Provide specific advice on what needs to be improved or why this service cannot be approved..."
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-violet-500/20 resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`px-5 py-2 rounded-xl text-white font-bold transition shadow-xs cursor-pointer flex items-center gap-1.5 ${
                isReject
                  ? "bg-rose-600 hover:bg-rose-700 shadow-rose-500/20"
                  : "bg-blue-600 hover:bg-blue-700 shadow-blue-500/20"
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isReject ? "Confirm Rejection" : "Send Changes Request"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
