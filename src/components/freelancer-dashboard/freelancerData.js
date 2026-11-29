"use client";

export const FREELANCER_PROFILE = {
  name: "New Specialist",
  title: "Freelance Specialist",
  avatar: "",
  initials: "SP",
  email: "",
  rating: 0.0,
  reviewsCount: 0,
  completedOrdersCount: 0,
  level: "New Seller",
  location: "Global",
  badge: "Independent Specialist",
};

export const FREELANCER_STATS = [
  {
    id: "total-gigs",
    label: "Total Gigs",
    value: "0",
    comparison: "0 published",
    isPositive: true,
  },
  {
    id: "active-gigs",
    label: "Active Gigs",
    value: "0",
    comparison: "Awaiting your first gig",
    isPositive: true,
  },
  {
    id: "pending-orders",
    label: "Pending Orders",
    value: "0",
    comparison: "No pending deliveries",
    isAlert: false,
  },
  {
    id: "completed-orders",
    label: "Completed Orders",
    value: "0",
    comparison: "0 completed",
    isPositive: true,
  },
  {
    id: "total-earnings",
    label: "Total Earnings",
    value: "$0.00",
    comparison: "Simulated Payouts",
    isPositive: true,
  },
  {
    id: "average-rating",
    label: "Average Rating",
    value: "0.0 ★",
    comparison: "Based on 0 reviews",
    isPositive: true,
  },
];

export const EARNINGS_METRICS = {
  totalEarnings: 0,
  pendingEscrow: 0,
  availableWithdrawal: 0,
  chartData: {
    monthly: [
      { label: "Jun", amount: 0 },
      { label: "Jul", amount: 0 },
      { label: "Aug", amount: 0 },
      { label: "Sep", amount: 0 },
      { label: "Oct", amount: 0 },
      { label: "Nov", amount: 0 },
    ],
    weekly: [
      { label: "Mon", amount: 0 },
      { label: "Tue", amount: 0 },
      { label: "Wed", amount: 0 },
      { label: "Thu", amount: 0 },
      { label: "Fri", amount: 0 },
      { label: "Sat", amount: 0 },
      { label: "Sun", amount: 0 },
    ],
    yearly: [
      { label: "2026", amount: 0 },
    ],
  },
};

export const FREELANCER_RECENT_ORDERS = [];
export const FREELANCER_ACTIVE_GIGS = [];
export const FREELANCER_RECENT_MESSAGES = [];
export const FREELANCER_RECENT_REVIEWS = [];
