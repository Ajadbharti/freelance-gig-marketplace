"use client";

export const INITIAL_FREELANCER_ORDERS = [];

export const ORDER_TABS = [
  { id: "all", label: "All Orders", statusMatch: null },
  { id: "new", label: "New Requests", statusMatch: "New Request" },
  { id: "in_progress", label: "In Progress", statusMatch: "In Progress" },
  { id: "delivered", label: "Delivered", statusMatch: "Delivered" },
  { id: "completed", label: "Completed", statusMatch: "Completed" },
  { id: "cancelled", label: "Cancelled", statusMatch: "Cancelled" },
];

export const ORDER_DATE_FILTERS = [
  { value: "all", label: "All Time" },
  { value: "7days", label: "Last 7 Days" },
  { value: "30days", label: "Last 30 Days" },
  { value: "this_month", label: "This Month" },
  { value: "90days", label: "Last 90 Days" },
];

export const ORDER_SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "deadline_earliest", label: "Delivery Deadline (Earliest)" },
  { value: "deadline_latest", label: "Delivery Deadline (Latest)" },
  { value: "amount_highest", label: "Highest Amount" },
  { value: "amount_lowest", label: "Lowest Amount" },
];

export const ORDER_STATUS_CONFIG = {
  "New Request": {
    label: "New Request",
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
    dot: "bg-amber-500",
  },
  "In Progress": {
    label: "In Progress",
    bg: "bg-violet-50",
    text: "text-violet-700",
    border: "border-violet-200",
    dot: "bg-violet-600",
  },
  Delivered: {
    label: "Delivered",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-600",
  },
  Completed: {
    label: "Completed",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-600",
  },
  Cancelled: {
    label: "Cancelled",
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    dot: "bg-rose-500",
  },
};
