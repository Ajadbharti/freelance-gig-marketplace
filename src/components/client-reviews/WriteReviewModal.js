"use client";

import { useState } from "react";
import { Star, X } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function WriteReviewModal({
  initialData, // can be a pending item or an existing review
  onClose,
  onSubmit,
}) {
  const { showToast } = useToast();

  const isEditing = Boolean(initialData?.id && initialData.id.startsWith("rev-"));

  const [rating, setRating] = useState(initialData?.rating || 5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");

  const ratingDescriptions = {
    1: "Poor — Multiple unresolved issues",
    2: "Fair — Below expected deliverables",
    3: "Average — Met basic requirements",
    4: "Very Good — High quality and reliable delivery",
    5: "Exceptional! Exceeded all project expectations",
  };

  const activeStarScore = hoverRating || rating;

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      showToast("Please provide both a title and review description.", "error");
      return;
    }

    const reviewPayload = {
      id: isEditing ? initialData.id : `rev-${Date.now()}`,
      orderId: initialData.orderId,
      gigTitle: initialData.gigTitle,
      gigCover: initialData.gigCover,
      package: initialData.package,
      freelancer: initialData.freelancer,
      rating,
      date: isEditing ? initialData.date : "Today",
      title: title.trim(),
      description: description.trim(),
      response: initialData.response || null,
    };

    onSubmit(reviewPayload, isEditing, initialData.id);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-3 border-b border-slate-100">
          <div>
            <span className="font-mono text-xs font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md">
              Order #{initialData.orderId}
            </span>
            <h3 className="font-headline text-lg sm:text-xl font-bold text-slate-900 mt-1">
              {isEditing ? "Edit Your Review" : "Leave a Public Review"}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gig & Freelancer Summary */}
        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
          <img
            src={initialData.gigCover}
            alt={initialData.gigTitle}
            className="h-11 w-11 rounded-xl object-cover shrink-0 border border-slate-200"
          />
          <div className="min-w-0">
            <p className="font-headline text-xs font-bold text-slate-900 truncate">
              {initialData.gigTitle}
            </p>
            <p className="text-[11px] text-slate-500">
              Specialist: <strong className="text-slate-700">{initialData.freelancer.name}</strong>
            </p>
          </div>
        </div>

        {/* Review Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Interactive Star Rating */}
          <div className="space-y-1.5 text-center sm:text-left">
            <label className="block text-xs font-bold text-slate-700">
              Overall Rating
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                  aria-label={`Rate ${star} stars`}
                >
                  <Star
                    className={`w-7 h-7 transition-colors ${
                      star <= activeStarScore
                        ? "fill-amber-400 text-amber-400"
                        : "fill-slate-100 text-slate-300"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Rating description caption */}
            <p className="text-[11px] text-amber-800 font-medium">
              {ratingDescriptions[activeStarScore]}
            </p>
          </div>

          {/* Review Title Input */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Review Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Exceptional service, high quality deliverables!"
              className="w-full rounded-2xl border border-slate-200 p-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          {/* Review Description Textarea */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700">
              Detailed Feedback
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Share details about the freelancer's communication, speed, accuracy, and overall quality of work..."
              className="w-full rounded-2xl border border-slate-200 p-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-md shadow-violet-500/20 transition cursor-pointer"
            >
              <span>{isEditing ? "Save Changes" : "Submit Public Review"}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
