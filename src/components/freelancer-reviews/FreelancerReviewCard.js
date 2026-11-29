"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Check,
  CornerDownRight,
  Edit2,
  ExternalLink,
  MapPin,
  MessageSquare,
  Send,
  Star,
  ThumbsUp,
  User,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function FreelancerReviewCard({
  review,
  onSaveResponse,
}) {
  const { showToast } = useToast();
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState(review.response?.text || "");
  const [helpfulCount, setHelpfulCount] = useState(review.helpfulCount || 0);
  const [hasLiked, setHasLiked] = useState(false);

  function handleStartReply() {
    setReplyText(review.response?.text || "");
    setIsReplying(true);
  }

  function handleCancelReply() {
    setReplyText(review.response?.text || "");
    setIsReplying(false);
  }

  function handleSubmitReply(e) {
    e.preventDefault();
    if (!replyText.trim()) {
      showToast("Response cannot be empty", "error");
      return;
    }

    onSaveResponse(review.id, replyText.trim());
    setIsReplying(false);
    showToast(
      review.response
        ? "Response updated successfully"
        : "Public reply posted to client review!",
      "success"
    );
  }

  function handleToggleHelpful() {
    if (!hasLiked) {
      setHelpfulCount((prev) => prev + 1);
      setHasLiked(true);
      showToast("Thank you for marking this review helpful", "info");
    } else {
      setHelpfulCount((prev) => Math.max(0, prev - 1));
      setHasLiked(false);
    }
  }

  const client = review.client;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs hover:shadow-sm transition-all space-y-5">
      {/* 1. Header: Client Info, Gig Context & Star Rating */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        {/* Client Avatar & Identity */}
        <div className="flex items-start gap-3.5 min-w-0">
          <img
            src={client.avatar}
            alt={client.name}
            className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-100 shadow-2xs shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="text-base font-bold text-slate-900 font-headline truncate">
                {client.name}
              </h4>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600">
                {client.company}
              </span>
            </div>

            <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <MapPin className="w-3 h-3" />
                {client.location}
              </span>
              <span>•</span>
              <span className="text-[11px] text-slate-500 font-medium">
                {client.ordersCount} completed with you
              </span>
            </div>
          </div>
        </div>

        {/* Rating Stars & Date */}
        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-1 shrink-0">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= review.rating
                    ? "fill-amber-400 text-amber-400"
                    : "fill-slate-100 text-slate-200"
                }`}
              />
            ))}
            <span className="text-xs font-bold text-slate-900 ml-1">
              {review.rating}.0
            </span>
          </div>

          <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1 mt-0.5">
            <Calendar className="w-3 h-3 text-slate-400" />
            {review.date}
          </span>
        </div>
      </div>

      {/* 2. Related Gig & Order Bar */}
      <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-slate-400 font-medium shrink-0">Service:</span>
          <span className="font-semibold text-slate-800 truncate">
            {review.gigTitle}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={`/dashboard/freelancer/orders`}
            className="inline-flex items-center gap-1 font-mono font-bold text-violet-700 hover:text-violet-900 bg-violet-50 hover:bg-violet-100/80 px-2 py-0.5 rounded border border-violet-200/70 transition"
          >
            <span>#{review.orderId}</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* 3. Review Comment */}
      <p className="text-sm text-slate-700 leading-relaxed font-normal whitespace-pre-wrap">
        {review.comment}
      </p>

      {/* 4. Tags & Helpful Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {/* Tags */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {review.tags?.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-xl bg-slate-100/80 text-slate-600 text-[11px] font-semibold"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Helpful Counter Button */}
        <button
          type="button"
          onClick={handleToggleHelpful}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
            hasLiked
              ? "bg-violet-50 border-violet-200 text-violet-700 shadow-2xs"
              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
          title="Mark review as helpful"
        >
          <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? "fill-violet-600 text-violet-600" : ""}`} />
          <span>Helpful ({helpfulCount})</span>
        </button>
      </div>

      {/* 5. Freelancer Response Section */}
      <div className="pt-2">
        {/* Existing Response Block */}
        {review.response && !isReplying && (
          <div className="p-4 rounded-2xl bg-violet-50/70 border border-violet-100/90 space-y-2 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-violet-600 text-white flex items-center justify-center font-bold text-[10px]">
                  AR
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900">
                    Alex Rivera <span className="text-violet-600 font-normal">(You)</span>
                  </span>
                  <span className="text-[10px] text-slate-400 ml-2">
                    Responded on {review.response.date}
                  </span>
                </div>
              </div>

              {/* Edit button */}
              {review.response.canEdit && (
                <button
                  type="button"
                  onClick={handleStartReply}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-800 transition cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Response</span>
                </button>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8 border-l-2 border-violet-300">
              {review.response.text}
            </p>
          </div>
        )}

        {/* No Response Yet: Show Reply Button */}
        {!review.response && !isReplying && (
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
            <span className="text-xs text-slate-500 font-medium">
              You haven&apos;t replied to this review yet. Replying publicly builds trust with potential clients.
            </span>
            <button
              type="button"
              onClick={handleStartReply}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs hover:shadow-sm transition cursor-pointer shrink-0 ml-3"
            >
              <CornerDownRight className="w-3.5 h-3.5" />
              <span>Reply to Client</span>
            </button>
          </div>
        )}

        {/* Reply Form */}
        {isReplying && (
          <form
            onSubmit={handleSubmitReply}
            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 animate-in fade-in duration-200"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5 font-headline">
                <CornerDownRight className="w-3.5 h-3.5 text-violet-600" />
                <span>
                  {review.response ? "Edit Response to Client" : "Write Response to Client"}
                </span>
              </span>
              <button
                type="button"
                onClick={handleCancelReply}
                className="text-slate-400 hover:text-slate-600 p-1"
                title="Cancel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <textarea
              rows={3}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Thank the client for their feedback or address their points professionally..."
              className="w-full p-3 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 leading-relaxed resize-none"
            />

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-[11px] text-slate-400">
                Your response will be visible on your public Freelancer Profile and Gig page.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCancelReply}
                  className="px-3 py-1.5 rounded-xl text-slate-600 hover:bg-slate-200/60 font-medium transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
                >
                  <Send className="w-3 h-3" />
                  <span>{review.response ? "Update Response" : "Submit Response"}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
