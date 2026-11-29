"use client";

export const INITIAL_GIGS = [];

export const GIG_CATEGORIES = [
  "All Categories",
  "Web Development",
  "Graphics and Design",
  "Writing and Translation",
  "Digital Marketing",
  "Video and Animation",
  "Data and AI",
  "Programming and Technology",
  "Business",
];

export const GIG_STATUSES = [
  "All",
  "Draft",
  "Pending",
  "Approved",
  "Published",
  "Rejected",
  "Suspended",
];

export const GIG_SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "most_orders", label: "Most Orders" },
  { value: "highest_rated", label: "Highest Rated" },
  { value: "highest_price", label: "Highest Starting Price" },
  { value: "lowest_price", label: "Lowest Starting Price" },
];

export const STATUS_CONFIG = {
  Published: {
    label: "Published",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
    description: "Live on marketplace and accepting client orders.",
  },
  Approved: {
    label: "Approved",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-500",
    description: "Verified by moderation. Ready for live publishing.",
  },
  "Pending Approval": {
    label: "Pending Approval",
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
    dot: "bg-amber-500",
    description: "Under editorial guidelines and security compliance check.",
  },
  Draft: {
    label: "Draft",
    bg: "bg-slate-100",
    text: "text-slate-700",
    border: "border-slate-300",
    dot: "bg-slate-400",
    description: "Unpublished work in progress. Only visible to you.",
  },
  Rejected: {
    label: "Rejected",
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    dot: "bg-rose-500",
    description: "Does not meet current marketplace guidelines. Needs edits.",
  },
  Suspended: {
    label: "Suspended",
    bg: "bg-orange-50",
    text: "text-orange-800",
    border: "border-orange-200",
    dot: "bg-orange-500",
    description: "Temporarily deactivated or hidden from search results.",
  },
};

export function getValidActionsForStatus(status) {
  switch (status) {
    case "Published":
      return ["view", "preview", "edit", "duplicate", "suspend"];
    case "Approved":
      return ["view", "preview", "edit", "duplicate"];
    case "Pending Approval":
      return ["preview", "edit"];
    case "Draft":
      return ["edit", "preview", "duplicate", "delete"];
    case "Rejected":
      return ["edit", "preview", "delete"];
    case "Suspended":
      return ["edit", "preview", "duplicate", "delete"];
    default:
      return ["preview", "edit"];
  }
}
