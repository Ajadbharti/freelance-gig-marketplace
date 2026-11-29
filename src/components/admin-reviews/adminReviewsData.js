"use client";

export const REVIEW_SUMMARY_STATS = {
  totalReviews: 0,
  averageRating: 0.0,
  positiveReviewsCount: 0,
  reportedReviewsCount: 0,
  publishedReviewsCount: 0,
  hiddenReviewsCount: 0,
  growthPercentage: "0% (awaiting client feedback)",
};

export const RATING_DISTRIBUTION = [
  { stars: 5, count: 0, percentage: 0, color: "bg-emerald-500" },
  { stars: 4, count: 0, percentage: 0, color: "bg-emerald-400" },
  { stars: 3, count: 0, percentage: 0, color: "bg-amber-400" },
  { stars: 2, count: 0, percentage: 0, color: "bg-orange-400" },
  { stars: 1, count: 0, percentage: 0, color: "bg-rose-500" },
];

export const INITIAL_REVIEWS_DATA = [];
