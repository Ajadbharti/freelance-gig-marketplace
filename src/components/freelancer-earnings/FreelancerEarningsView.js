"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Sparkles, ShieldCheck, Download, History, Receipt } from "lucide-react";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import EarningsSummaryCards from "./EarningsSummaryCards";
import EarningsAnalyticsChart from "./EarningsAnalyticsChart";
import EarningsBreakdownCard from "./EarningsBreakdownCard";
import PayoutInformationCard from "./PayoutInformationCard";
import TransactionsFilters from "./TransactionsFilters";
import TransactionsTable from "./TransactionsTable";
import PaymentHistorySection from "./PaymentHistorySection";
import EarningsPagination from "./EarningsPagination";
import EarningsEmptyState from "./EarningsEmptyState";
import WithdrawalModal from "./WithdrawalModal";
import TransactionDetailsModal from "./TransactionDetailsModal";
import {
  EARNINGS_SUMMARY,
  TRANSACTIONS_DATA,
} from "./earningsData";
import { useToast } from "@/components/ui/ToastProvider";

export default function FreelancerEarningsView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Summary State (can reflect simulated withdrawals)
  const [summary, setSummary] = useState(EARNINGS_SUMMARY);

  // Tab: 'transactions' | 'payouts'
  const [activeLedgerTab, setActiveLedgerTab] = useState("transactions");

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortOption, setSortOption] = useState("newest");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Modals
  const [isWithdrawalOpen, setIsWithdrawalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  // Filtered & Sorted Transactions
  const filteredTransactions = useMemo(() => {
    return TRANSACTIONS_DATA.filter((txn) => {
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTxn = txn.id.toLowerCase().includes(q);
        const matchOrder = txn.orderId.toLowerCase().includes(q);
        const matchGig = txn.gigTitle.toLowerCase().includes(q);
        const matchClient = (txn.client || "").toLowerCase().includes(q);
        if (!matchTxn && !matchOrder && !matchGig && !matchClient) return false;
      }

      // Status filter
      if (statusFilter !== "All" && txn.status !== statusFilter) {
        return false;
      }

      // Date filter
      if (dateFilter === "7days") {
        if (!txn.date.includes("Nov 2")) return false;
      }

      return true;
    }).sort((a, b) => {
      switch (sortOption) {
        case "newest":
          return new Date(b.date) - new Date(a.date);
        case "oldest":
          return new Date(a.date) - new Date(b.date);
        case "highest_net":
          return b.netAmount - a.netAmount;
        case "lowest_net":
          return a.netAmount - b.netAmount;
        default:
          return 0;
      }
    });
  }, [searchQuery, statusFilter, dateFilter, sortOption]);

  // Pagination calculation
  const totalItems = filteredTransactions.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const paginatedTransactions = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTransactions.slice(start, start + itemsPerPage);
  }, [filteredTransactions, currentPage, itemsPerPage]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "All" ||
    dateFilter !== "all" ||
    sortOption !== "newest";

  function handleResetFilters() {
    setSearchQuery("");
    setStatusFilter("All");
    setDateFilter("all");
    setSortOption("newest");
    setCurrentPage(1);
    showToast("Filters reset to default view.", "info");
  }

  // Handle simulated withdrawal
  function handleConfirmWithdrawal(withdrawnAmount) {
    setSummary((prev) => ({
      ...prev,
      availableBalance: Math.max(0, prev.availableBalance - withdrawnAmount),
      payoutInfo: {
        ...prev.payoutInfo,
        availableBalance: Math.max(0, prev.payoutInfo.availableBalance - withdrawnAmount),
      },
    }));
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: earnings) */}
      <FreelancerDashboardSidebar
        activeNav="earnings"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Earnings Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* 2. Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Earnings
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Seller Ledger</span>
                </span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1">
                Track your income, monitor payments, and manage your freelance revenue.
              </p>
            </div>

            {/* Quick Withdraw Header CTA */}
            <div className="shrink-0 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsWithdrawalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-sans text-xs sm:text-sm font-semibold shadow-md shadow-emerald-500/20 active:scale-[0.99] transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Withdraw Funds</span>
              </button>
            </div>
          </div>

          {/* 3. Earnings Summary Cards (4 Cards) */}
          <EarningsSummaryCards
            summary={summary}
            onOpenWithdrawal={() => setIsWithdrawalOpen(true)}
          />

          {/* 4. Analytics Chart & 5. Revenue Breakdown Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Chart (7 cols on Desktop) */}
            <div className="lg:col-span-7 min-w-0">
              <EarningsAnalyticsChart />
            </div>

            {/* Breakdown (5 cols on Desktop) */}
            <div className="lg:col-span-5 min-w-0">
              <EarningsBreakdownCard breakdown={summary.breakdown} />
            </div>
          </div>

          {/* 9. Payout Information Card */}
          <PayoutInformationCard
            payoutInfo={summary.payoutInfo}
            onOpenWithdrawal={() => setIsWithdrawalOpen(true)}
          />

          {/* Ledger Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-200/80 pt-2">
            <button
              type="button"
              onClick={() => setActiveLedgerTab("transactions")}
              className={`inline-flex items-center gap-2 px-4 py-3 border-b-2 font-headline text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeLedgerTab === "transactions"
                  ? "border-violet-600 text-violet-700 bg-violet-50/40 rounded-t-xl"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Receipt className="w-4 h-4" />
              <span>Recent Transactions ({TRANSACTIONS_DATA.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveLedgerTab("payouts")}
              className={`inline-flex items-center gap-2 px-4 py-3 border-b-2 font-headline text-xs sm:text-sm font-bold transition cursor-pointer ${
                activeLedgerTab === "payouts"
                  ? "border-violet-600 text-violet-700 bg-violet-50/40 rounded-t-xl"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <History className="w-4 h-4" />
              <span>Payment &amp; Payout History</span>
            </button>
          </div>

          {/* View Tab 1: Recent Transactions Table & Filters */}
          {activeLedgerTab === "transactions" && (
            <div className="space-y-4">
              {/* 7. Transaction Filters */}
              <TransactionsFilters
                searchQuery={searchQuery}
                onSearchChange={(q) => {
                  setSearchQuery(q);
                  setCurrentPage(1);
                }}
                statusFilter={statusFilter}
                onStatusChange={(st) => {
                  setStatusFilter(st);
                  setCurrentPage(1);
                }}
                dateFilter={dateFilter}
                onDateFilterChange={(df) => {
                  setDateFilter(df);
                  setCurrentPage(1);
                }}
                sortOption={sortOption}
                onSortChange={(sort) => setSortOption(sort)}
                onResetFilters={handleResetFilters}
                hasActiveFilters={hasActiveFilters}
              />

              {/* 6. Transactions Table or 10. Empty State */}
              {paginatedTransactions.length > 0 ? (
                <div className="space-y-4">
                  <TransactionsTable
                    transactions={paginatedTransactions}
                    onViewDetails={(txn) => {
                      setSelectedTransaction(txn);
                      setIsReceiptOpen(true);
                    }}
                  />

                  {/* 11. Pagination */}
                  <EarningsPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    itemsPerPage={itemsPerPage}
                    totalItems={totalItems}
                    onPageChange={(p) => setCurrentPage(p)}
                    onItemsPerPageChange={(num) => {
                      setItemsPerPage(num);
                      setCurrentPage(1);
                    }}
                  />
                </div>
              ) : (
                <EarningsEmptyState
                  isFiltered={hasActiveFilters}
                  onResetFilters={handleResetFilters}
                />
              )}
            </div>
          )}

          {/* View Tab 2: 8. Payment History */}
          {activeLedgerTab === "payouts" && (
            <PaymentHistorySection
              onViewPaymentDetails={(payment) => {
                setSelectedTransaction({
                  id: payment.ref,
                  orderId: payment.orderId,
                  gigTitle: "Disbursed Escrow Balance Payout",
                  date: payment.date,
                  grossAmount: payment.amount,
                  platformFee: 0,
                  netAmount: payment.amount,
                  status: payment.status,
                  paymentMethod: payment.method,
                  note: `Disbursement batch ${payment.disbursementRef} credited to verified bank.`,
                });
                setIsReceiptOpen(true);
              }}
            />
          )}
        </main>

        {/* Dashboard Footer */}
        <footer className="py-6 px-8 border-t border-slate-200/80 bg-white/70 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 GigMarket Inc. Freelancer Specialist Portal &amp; Smart Escrow Ledger.</span>
          <div className="flex items-center gap-4">
            <span>Guaranteed Milestones</span>
            <span>·</span>
            <span>Automated Payouts</span>
            <span>·</span>
            <span>Seller Protection</span>
          </div>
        </footer>
      </div>

      {/* Simulated Withdrawal Modal */}
      <WithdrawalModal
        isOpen={isWithdrawalOpen}
        onClose={() => setIsWithdrawalOpen(false)}
        availableBalance={summary.availableBalance}
        onConfirmWithdrawal={handleConfirmWithdrawal}
      />

      {/* Receipt Modal */}
      <TransactionDetailsModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        transaction={selectedTransaction}
      />
    </div>
  );
}
