"use client";

export const FREELANCER_REVIEWS_STATS = {
  totalReviews: 0,
  averageRating: 0.0,
  fiveStarCount: 0,
  fiveStarPercentage: 0,
  responseRate: 100,
  responseRateTime: "Avg response: < 1 hr",
  distribution: [
    { stars: 5, count: 0, percentage: 0 },
    { stars: 4, count: 0, percentage: 0 },
    { stars: 3, count: 0, percentage: 0 },
    { stars: 2, count: 0, percentage: 0 },
    { stars: 1, count: 0, percentage: 0 },
  ],
  performanceTrends: [
    { month: "Nov", reviews: 0, rating: 0 },
  ],
  reputationHighlights: [
    { label: "Positive Feedback", value: "100%", change: "Ready for client orders" },
    { label: "On-Time Deliveries", value: "100%", change: "Ready for milestones" },
  ],
};

export const FREELANCER_GIGS_FILTER_OPTIONS = [
  "All Gigs",
];

export const INITIAL_FREELANCER_REVIEWS = [];
