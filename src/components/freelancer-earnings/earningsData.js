"use client";

export const EARNINGS_SUMMARY = {
  totalEarnings: 0.0,
  availableBalance: 0.0,
  pendingPayments: 0.0,
  thisMonthEarnings: 0.0,
  comparisons: {
    total: "0% (Simulated Payouts)",
    available: "Ready for simulated withdrawal",
    pending: "0 milestones in review",
    thisMonth: "0% vs last month",
  },
  breakdown: {
    grossRevenue: 0.0,
    platformFee: 0.0,
    platformFeeRate: "10.0%",
    refunds: 0.0,
    netEarnings: 0.0,
    netPercentage: "90.0%",
  },
  payoutInfo: {
    availableBalance: 0.0,
    minimumThreshold: 50.0,
    nextEligibleDate: "Instant on-demand (Simulated)",
    payoutStatus: "Ready for Simulated Transfer",
    linkedAccount: "Direct Deposit (Simulated Escrow)",
    notice:
      "Simulated Escrow Sandbox: Payments, withdrawals, and escrow disbursements are simulated for this marketplace reference project. No real financial debit or credit occurs.",
  },
};

export const ANALYTICS_DATA = {
  weekly: {
    period: "Current Week",
    total: 0,
    comparison: "0% vs previous week",
    isPositive: true,
    points: [
      { label: "Mon", amount: 0 },
      { label: "Tue", amount: 0 },
      { label: "Wed", amount: 0 },
      { label: "Thu", amount: 0 },
      { label: "Fri", amount: 0 },
      { label: "Sat", amount: 0 },
      { label: "Sun", amount: 0 },
    ],
  },
  monthly: {
    period: "Last 6 Months",
    total: 0,
    comparison: "0% vs previous 6 months",
    isPositive: true,
    points: [
      { label: "Jun", amount: 0 },
      { label: "Jul", amount: 0 },
      { label: "Aug", amount: 0 },
      { label: "Sep", amount: 0 },
      { label: "Oct", amount: 0 },
      { label: "Nov", amount: 0 },
    ],
  },
  yearly: {
    period: "2026",
    total: 0,
    comparison: "0% annual growth",
    isPositive: true,
    points: [
      { label: "2026", amount: 0 },
    ],
  },
};

export const TRANSACTIONS_DATA = [];

export const PAYMENT_HISTORY_DATA = [];

export const TRANSACTION_STATUS_CONFIG = {
  Completed: {
    label: "Completed",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
  },
  Pending: {
    label: "Pending",
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
    dot: "bg-amber-500",
  },
  Failed: {
    label: "Failed",
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    dot: "bg-rose-500",
  },
  Refunded: {
    label: "Refunded",
    bg: "bg-slate-100",
    text: "text-slate-600",
    border: "border-slate-300",
    dot: "bg-slate-400",
  },
};
