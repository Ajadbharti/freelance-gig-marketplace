"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  Lock,
  RotateCcw,
  ShieldAlert,
  Star,
  Trash2,
  X,
} from "lucide-react";

export default function AdminReviewModerationModal({
  isOpen,
  review,
  actionType = "hide", // 'hide' | 'restore' | 'resolve' | 'remove'
  onClose,
  onConfirmAction,
}) {
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !review) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (actionType === "remove" && !reason.trim()) {
      alert("Please provide an administrative policy justification for permanent removal.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmAction(review.id, actionType, reason);
      setIsSubmitting(false);
      onClose();
    }, 300);
  };

  function getModalConfig() {
    switch (actionType) {
      case "hide":
        return {
          title: "Hide Review from Marketplace",
          icon: EyeOff,
          iconBg: "bg-amber-100 text-amber-700",
          submitBtnText: "Confirm Hide",
          submitBtnBg: "bg-amber-600 hover:bg-amber-700",
          description:
            "This will hide the review from public gig and profile listings while preserving the audit record.",
        };
      case "restore":
        return {
          title: "Restore Review to Public Catalog",
          icon: CheckCircle2,
          iconBg: "bg-emerald-100 text-emerald-700",
          submitBtnText: "Confirm Restore",
          submitBtnBg: "bg-emerald-600 hover:bg-emerald-700",
          description:
            "This review will be published again and will factor into the freelancer's public marketplace score.",
        };
      case "resolve":
        return {
          title: "Mark Report as Resolved",
          icon: RotateCcw,
          iconBg: "bg-violet-100 text-violet-700",
          submitBtnText: "Resolve Report",
          submitBtnBg: "bg-violet-600 hover:bg-violet-700",
          description:
            "Clears the reported flag from this review and archives the investigation record.",
        };
      case "remove":
      default:
        return {
          title: "Remove Review (Policy Violation)",
          icon: Trash2,
          iconBg: "bg-rose-100 text-rose-700",
          submitBtnText: "Remove Review Permanently",
          submitBtnBg: "bg-rose-600 hover:bg-rose-700",
          description:
            "This permanently removes the review from public view under platform Terms of Service violations.",
        };
    }
  }

  const config = getModalConfig();
  const IconComponent = config.icon;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${config.iconBg}`}>
                <IconComponent className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  {config.title}
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  {review.id} • Order #{review.orderId}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              {config.description}
            </p>

            {/* Read-Only Snippet */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 truncate">{review.title}</span>
                <span className="text-amber-500 font-bold flex items-center gap-1 shrink-0">
                  ★ {review.rating}.0
                </span>
              </div>
              <p className="text-slate-500 text-[11px] line-clamp-2">
                "{review.content}"
              </p>
              <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-[10px] text-slate-400">
                <span>By: {review.client.name}</span>
                <span>Specialist: {review.freelancer.name}</span>
              </div>
            </div>

            {/* Report Reason display if reported */}
            {review.isReported && review.reportDetails && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-rose-700">Flagged Reason:</span>
                <p className="text-[11px] text-rose-800">
                  {review.reportDetails.reasonText}
                </p>
              </div>
            )}

            {/* Mandatory / Optional Administrative Policy Justification */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Administrative Justification Note {actionType === "remove" && <span className="text-rose-500">*</span>}
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                placeholder="Log internal explanation or Terms of Service policy reference for this moderation action..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
                required={actionType === "remove"}
              />
            </div>

            {/* Non-editable policy statement */}
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <Lock className="w-3 h-3 text-slate-400 shrink-0" />
              <span>GigMarket Moderation Standards: Admins cannot edit review text or rating scores.</span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-xs font-bold transition shadow-xs cursor-pointer ${config.submitBtnBg}`}
              >
                <span>{isSubmitting ? "Processing..." : config.submitBtnText}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
