"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Flag,
  History,
  Lock,
  MessageSquare,
  Package,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  User,
  X,
  XCircle,
} from "lucide-react";

export default function AdminReviewDetailsDrawer({
  review,
  isOpen,
  onClose,
  onViewRelatedOrder,
  onViewClientProfile,
  onViewFreelancerProfile,
  onOpenModerationModal,
}) {
  // Close on ESC
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !review) return null;

  function renderStars(rating) {
    return (
      <div className="flex items-center gap-1.5">
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-4 h-4 ${
                star <= rating
                  ? "fill-amber-400 text-amber-400"
                  : "text-slate-200 fill-slate-100"
              }`}
            />
          ))}
        </div>
        <span className="font-black text-sm text-slate-900 font-headline ml-1">
          {rating}.0 out of 5.0
        </span>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <aside className="w-screen max-w-xl sm:max-w-2xl bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-200/90 flex items-center justify-between bg-slate-50/70 shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-lg">
                  {review.id}
                </span>

                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    review.status === "Published"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : review.status === "Hidden"
                      ? "bg-slate-100 text-slate-700 border border-slate-200"
                      : "bg-rose-50 text-rose-700 border border-rose-200"
                  }`}
                >
                  {review.status}
                </span>

                {review.isReported && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-800 border border-rose-200 animate-pulse">
                    <Flag className="w-2.5 h-2.5" />
                    Flagged
                  </span>
                )}
              </div>

              <h2 className="text-base sm:text-lg font-black text-slate-900 font-headline">
                Review & Quality Moderation
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition cursor-pointer"
              title="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body Scrollable */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Reported Alert Card (if reported) */}
            {review.isReported && review.reportDetails && (
              <div className="p-4 rounded-2xl bg-rose-50/90 border border-rose-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-900 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                    Reported by {review.reportDetails.reportedBy}
                  </span>
                  <span className="text-[10px] text-rose-700 font-mono">
                    {review.reportDetails.reportedAt}
                  </span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-rose-200/70 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase text-slate-400">
                      Report Reason:
                    </span>
                    <span className="font-bold text-rose-800">
                      {review.reportDetails.reasonCategory}
                    </span>
                  </div>
                  <p className="text-slate-700 leading-relaxed text-[11px]">
                    "{review.reportDetails.reasonText}"
                  </p>
                </div>
              </div>
            )}

            {/* Review Content Card (Immutable client text) */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/60">
                {renderStars(review.rating)}
                <span className="text-[11px] text-slate-400 font-mono">
                  Submitted on {review.date} at {review.time}
                </span>
              </div>

              <div>
                <h3 className="font-black text-slate-900 text-sm sm:text-base leading-snug">
                  {review.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-2 whitespace-pre-wrap">
                  "{review.content}"
                </p>
              </div>

              {/* Immutable Security Notice */}
              <div className="flex items-center gap-1.5 pt-2 border-t border-slate-200/60 text-[10px] text-slate-400 font-medium">
                <Lock className="w-3 h-3 text-slate-400" />
                <span>Original review content & star rating are cryptographically immutable. Admins cannot alter client text.</span>
              </div>
            </div>

            {/* Freelancer's Public Reply (if any) */}
            {review.response && (
              <div className="p-4 rounded-2xl bg-violet-50/50 border border-violet-100 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-violet-900 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-violet-600" />
                    Freelancer's Public Response
                  </span>
                  <span className="text-[10px] text-violet-700 font-mono">
                    {review.response.date}
                  </span>
                </div>
                <p className="text-slate-700 bg-white p-3 rounded-xl border border-violet-100/80 leading-relaxed">
                  "{review.response.text}"
                </p>
              </div>
            )}

            {/* Related Order & Gig Info */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Related Order & Listing
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewRelatedOrder(review.orderId);
                  }}
                  className="text-violet-600 hover:text-violet-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>View Order #{review.orderId}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={review.gig.thumbnail}
                  alt={review.gig.title}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md border border-violet-100">
                    {review.gig.category}
                  </span>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm mt-1 truncate">
                    {review.gig.title}
                  </h4>
                </div>
              </div>
            </div>

            {/* Client & Freelancer Two-Column Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Client Profile Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Reviewer (Client)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewClientProfile(review.client);
                    }}
                    className="text-violet-600 hover:text-violet-800 text-[11px] font-bold cursor-pointer"
                  >
                    Profile →
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <img
                    src={review.client.avatar}
                    alt={review.client.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 text-xs truncate">
                      {review.client.name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {review.client.company || review.client.email}
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-emerald-700 font-bold flex items-center gap-1 pt-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Verified Marketplace Purchase
                </div>
              </div>

              {/* Freelancer Profile Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Reviewed Specialist
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewFreelancerProfile(review.freelancer);
                    }}
                    className="text-violet-600 hover:text-violet-800 text-[11px] font-bold cursor-pointer"
                  >
                    Profile →
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <img
                    src={review.freelancer.avatar}
                    alt={review.freelancer.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 text-xs truncate">
                      {review.freelancer.name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {review.freelancer.title}
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 font-semibold pt-1">
                  Overall Rating: <span className="text-amber-600 font-bold">★ {review.freelancer.rating}</span> • {review.freelancer.level}
                </div>
              </div>
            </div>

            {/* Moderation History */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-violet-600" />
                <span>Moderation & Audit History</span>
              </h4>

              {review.moderationHistory && review.moderationHistory.length > 0 ? (
                <div className="space-y-2">
                  {review.moderationHistory.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-200/80 bg-slate-50/50 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-800">
                        <span>{item.action}</span>
                        <span className="font-mono text-[10px] text-slate-400 font-normal">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="text-slate-600 text-[11px]">
                        {item.notes}
                      </p>
                      <div className="text-[10px] text-slate-400">
                        Actor: {item.actor}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-3 rounded-xl border border-slate-100 bg-slate-50 text-slate-400 text-xs italic text-center">
                  No moderation actions logged yet for this review.
                </div>
              )}
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-4 sm:p-5 border-t border-slate-200/90 bg-slate-50/80 shrink-0 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              {review.status !== "Hidden" ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModerationModal(review, "hide");
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition shadow-2xs cursor-pointer"
                >
                  <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                  <span>Hide Review</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModerationModal(review, "restore");
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Restore Review</span>
                </button>
              )}

              {review.isReported ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModerationModal(review, "resolve");
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs shadow-violet-500/20 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Resolve Report</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewRelatedOrder(review.orderId);
                  }}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition shadow-2xs cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  <span>Inspect Order</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenModerationModal(review, "remove");
              }}
              className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-rose-600 hover:text-rose-700 hover:bg-rose-50 text-xs font-bold transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remove Review Permanently (Policy Violation)</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
