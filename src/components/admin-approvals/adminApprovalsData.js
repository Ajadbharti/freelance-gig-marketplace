"use client";

export const APPROVAL_STATS = {
  pendingReview: 0,
  approvedToday: 0,
  rejectedToday: 0,
  totalReviewed: 0,
  avgReviewTime: "0 mins",
};

export const QUALITY_CHECKLIST_TEMPLATE = [
  { id: "title", label: "Title is clear, professional, and relevant", checked: false },
  { id: "description", label: "Description is complete and deliverables are specific", checked: false },
  { id: "pricing", label: "Pricing is appropriate, fair, and understandable", checked: false },
  { id: "images", label: "Images and portfolio media are high resolution and relevant", checked: false },
  { id: "category", label: "Category and search tags are accurately assigned", checked: false },
  { id: "prohibited", label: "No prohibited, deceptive, or misleading content", checked: false },
  { id: "duplicate", label: "No duplicate, scraped, or spam listing detected", checked: false },
];

export const INITIAL_SUBMISSIONS_DATA = [];
