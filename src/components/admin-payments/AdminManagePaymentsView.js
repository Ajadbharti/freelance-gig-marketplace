"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminPaymentsNotice from "./AdminPaymentsNotice";
import AdminPaymentsStats from "./AdminPaymentsStats";
import AdminPaymentsTabs from "./AdminPaymentsTabs";
import AdminPaymentsFilters from "./AdminPaymentsFilters";
import AdminPaymentsTable from "./AdminPaymentsTable";
import AdminPaymentsPagination from "./AdminPaymentsPagination";
import AdminPaymentsEmptyState from "./AdminPaymentsEmptyState";
import AdminPaymentDetailsDrawer from "./AdminPaymentDetailsDrawer";
import AdminPaymentRefundModal from "./AdminPaymentRefundModal";
import AdminPaymentReceiptModal from "./AdminPaymentReceiptModal";
import AdminUserProfileModal from "@/components/admin-orders/AdminUserProfileModal";
import {
  INITIAL_PAYMENTS_DATA,
  PAYMENT_SUMMARY_STATS,
} from "./adminPaymentsData";
import { useToast } from "@/components/ui/ToastProvider";
import {
  CreditCard,
  DollarSign,
  Download,
  Filter,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function AdminManagePaymentsView() {
  const router = useRouter();
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Payments State
  const [payments, setPayments] = useState(INITIAL_PAYMENTS_DATA);

  // Filters State
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'Successful' | 'Pending' | 'Failed' | 'Refunded'
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState("all");
  const [paymentMethodFilter, setPaymentMethodFilter] = useState("all");
  const [amountRange, setAmountRange] = useState("all");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Drawer State
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [refundModal, setRefundModal] = useState({
    isOpen: false,
    payment: null,
  });

  const [receiptModal, setReceiptModal] = useState({
    isOpen: false,
    payment: null,
  });

  const [userProfileModal, setUserProfileModal] = useState({
    isOpen: false,
    user: null,
    userType: "client",
  });

  // Dynamic Statistics
  const stats = useMemo(() => {
    const totalVolume = payments.reduce((acc, p) => acc + (p.orderAmount || 0), 0);
    const platformRevenue = payments.reduce(
      (acc, p) => acc + (p.status !== "Failed" ? p.platformFee || 0 : 0),
      0
    );
    const freelancerEarnings = payments.reduce(
      (acc, p) => acc + (p.status === "Successful" ? p.freelancerEarnings || 0 : 0),
      0
    );
    const successfulTransactions = payments.filter((p) => p.status === "Successful").length;
    const totalTxns = payments.length;
    const successRate = totalTxns > 0 ? `${((successfulTransactions / totalTxns) * 100).toFixed(1)}%` : "100%";

    return {
      totalVolume,
      platformRevenue,
      freelancerEarnings,
      successfulTransactions,
      successRate,
      growthPercentage: "+22.4% vs last month",
    };
  }, [payments]);

  // Tab counts
  const tabCounts = useMemo(() => {
    return {
      all: payments.length,
      successful: payments.filter((p) => p.status === "Successful").length,
      pending: payments.filter((p) => p.status === "Pending").length,
      failed: payments.filter((p) => p.status === "Failed").length,
      refunded: payments.filter((p) => p.status === "Refunded").length,
    };
  }, [payments]);

  // Filtered Payments
  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      // 1. Tab Status
      if (activeTab !== "all" && p.status !== activeTab) {
        return false;
      }

      // 2. Search query (TXN ID, Order ID, Client, Freelancer)
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const matchId = p.id.toLowerCase().includes(q);
        const matchOrder = p.orderId.toLowerCase().includes(q);
        const matchClient = p.client.name.toLowerCase().includes(q);
        const matchFreelancer = p.freelancer.name.toLowerCase().includes(q);
        const matchMethod = p.paymentMethod.toLowerCase().includes(q);

        if (!matchId && !matchOrder && !matchClient && !matchFreelancer && !matchMethod) {
          return false;
        }
      }

      // 3. Payment Method Filter
      if (paymentMethodFilter !== "all" && !p.paymentMethod.includes(paymentMethodFilter)) {
        return false;
      }

      // 4. Amount Range Filter
      const amt = p.orderAmount;
      if (amountRange === "under100" && amt >= 100) return false;
      if (amountRange === "100to500" && (amt < 100 || amt > 500)) return false;
      if (amountRange === "500to1000" && (amt < 500 || amt > 1000)) return false;
      if (amountRange === "over1000" && amt <= 1000) return false;

      // 5. Date Range (sample criteria)
      if (dateRange === "today" && !p.paymentDate.includes("Nov 28")) {
        return false;
      }

      return true;
    });
  }, [payments, activeTab, searchQuery, paymentMethodFilter, amountRange, dateRange]);

  // Paginated Payments
  const totalPages = Math.ceil(filteredPayments.length / pageSize) || 1;
  const paginatedPayments = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredPayments.slice(start, start + pageSize);
  }, [filteredPayments, currentPage, pageSize]);

  // Handlers
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setCurrentPage(1);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveTab("all");
    setDateRange("all");
    setPaymentMethodFilter("all");
    setAmountRange("all");
    setGlobalSearch("");
    setCurrentPage(1);
  };

  const handleSelectPayment = (payment) => {
    setSelectedPayment(payment);
    setIsDrawerOpen(true);
  };

  const handleViewRelatedOrder = (orderId) => {
    router.push(`/admin/orders/${orderId}`);
  };

  const handleViewClientProfile = (client) => {
    setUserProfileModal({
      isOpen: true,
      user: client,
      userType: "client",
    });
  };

  const handleViewFreelancerProfile = (freelancer) => {
    setUserProfileModal({
      isOpen: true,
      user: freelancer,
      userType: "freelancer",
    });
  };

  const handleExportReceipt = (payment) => {
    setReceiptModal({
      isOpen: true,
      payment,
    });
  };

  const handleOpenRefundModal = (payment) => {
    setRefundModal({
      isOpen: true,
      payment,
    });
  };

  const handleConfirmRefund = (txnId, refundReason, refundType, notes) => {
    setPayments((prev) =>
      prev.map((p) => {
        if (p.id === txnId) {
          const refundAmt = refundType === "full" ? p.orderAmount : p.orderAmount / 2;
          return {
            ...p,
            status: "Refunded",
            escrowStatus: `${refundType === "full" ? "100%" : "50%"} Refunded to Client`,
            refund: {
              refundedAt: "Just now",
              amount: refundAmt,
              reason: refundReason,
              refundRef: `re_${txnId}_rf`,
              refundMethod: p.paymentMethod,
              authorizedBy: "Super Admin (Sarah Jenkins)",
            },
            timeline: [
              {
                title: "Refund Issued",
                date: "Just now",
                completed: true,
                note: `Simulated refund of $${refundAmt.toFixed(2)} processed back to client. Reason: ${refundReason}.`,
              },
              ...(p.timeline || []),
            ],
          };
        }
        return p;
      })
    );

    if (selectedPayment && selectedPayment.id === txnId) {
      setSelectedPayment((prev) => ({
        ...prev,
        status: "Refunded",
        escrowStatus: `${refundType === "full" ? "100%" : "50%"} Refunded to Client`,
      }));
    }

    showToast(`Simulated refund processed for transaction ${txnId}`, "success");
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    const headers = [
      "Transaction ID",
      "Order ID",
      "Client Name",
      "Client Email",
      "Freelancer Name",
      "Freelancer Email",
      "Order Amount (USD)",
      "Platform Fee (USD)",
      "Freelancer Net (USD)",
      "Payment Method",
      "Payment Date",
      "Payment Status",
      "Escrow Status",
      "Gateway Reference",
    ];

    const rows = filteredPayments.map((p) => [
      p.id,
      p.orderId,
      `"${p.client.name.replace(/"/g, '""')}"`,
      p.client.email,
      `"${p.freelancer.name.replace(/"/g, '""')}"`,
      p.freelancer.email,
      p.orderAmount.toFixed(2),
      p.platformFee.toFixed(2),
      p.freelancerEarnings.toFixed(2),
      `"${p.paymentMethod.replace(/"/g, '""')}"`,
      `"${p.paymentDate}"`,
      p.status,
      `"${p.escrowStatus}"`,
      p.gatewayRef,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `gigmarket-payments-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("Payment transactions exported to CSV", "success");
  };

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Super Admin Sidebar (active: payments) */}
      <SuperAdminSidebar
        activeNav="payments"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <SuperAdminHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
          searchQuery={globalSearch}
          onSearch={(q) => {
            setGlobalSearch(q);
            setSearchQuery(q);
            setCurrentPage(1);
          }}
        />

        {/* Page Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-7">
          {/* 2. Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
                  Payments Management
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-800 text-xs font-bold border border-violet-200 shadow-2xs">
                  <CreditCard className="w-3.5 h-3.5 text-violet-600" />
                  <span>Escrow & Revenue Ledger</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                Monitor transactions, payment records, platform revenue, and freelancer earnings.
              </p>
            </div>

            {/* Quick Header Actions */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsFiltersOpen((prev) => !prev)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition shadow-2xs cursor-pointer ${
                  isFiltersOpen
                    ? "bg-violet-50 border-violet-200 text-violet-700"
                    : "bg-white border-slate-200 hover:border-slate-300 text-slate-700"
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              <button
                type="button"
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs shadow-violet-500/20 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Transactions</span>
              </button>
            </div>
          </div>

          {/* 3. Demo / Simulated Payment Notice */}
          <AdminPaymentsNotice />

          {/* 4. Statistics Cards */}
          <AdminPaymentsStats stats={stats} />

          {/* 5. Payment Status Tabs */}
          <AdminPaymentsTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            counts={tabCounts}
          />

          {/* 6. Search & Filters Toolbar */}
          <AdminPaymentsFilters
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            paymentMethodFilter={paymentMethodFilter}
            onPaymentMethodFilterChange={setPaymentMethodFilter}
            amountRange={amountRange}
            onAmountRangeChange={setAmountRange}
            isFiltersOpen={isFiltersOpen}
            onToggleFilters={() => setIsFiltersOpen((prev) => !prev)}
            onResetFilters={handleResetFilters}
            onExportCSV={handleExportCSV}
            totalResults={filteredPayments.length}
          />

          {/* 7. Payments Table or Empty State */}
          {filteredPayments.length === 0 ? (
            <AdminPaymentsEmptyState
              searchQuery={searchQuery}
              activeTab={activeTab}
              hasFilters={
                dateRange !== "all" ||
                paymentMethodFilter !== "all" ||
                amountRange !== "all"
              }
              onResetFilters={handleResetFilters}
            />
          ) : (
            <AdminPaymentsTable
              payments={paginatedPayments}
              onSelectPayment={handleSelectPayment}
              onViewRelatedOrder={handleViewRelatedOrder}
              onViewClientProfile={handleViewClientProfile}
              onViewFreelancerProfile={handleViewFreelancerProfile}
              onExportReceipt={handleExportReceipt}
              onOpenRefundModal={handleOpenRefundModal}
            />
          )}

          {/* 8. Pagination */}
          {filteredPayments.length > 0 && (
            <AdminPaymentsPagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={filteredPayments.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={(newSize) => {
                setPageSize(newSize);
                setCurrentPage(1);
              }}
            />
          )}
        </main>
      </div>

      {/* Side Panel Drawer: Payment Details */}
      <AdminPaymentDetailsDrawer
        payment={selectedPayment}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedPayment(null);
        }}
        onViewRelatedOrder={handleViewRelatedOrder}
        onViewClientProfile={handleViewClientProfile}
        onViewFreelancerProfile={handleViewFreelancerProfile}
        onExportReceipt={handleExportReceipt}
        onOpenRefundModal={handleOpenRefundModal}
      />

      {/* Modal: Process Refund Confirmation */}
      <AdminPaymentRefundModal
        isOpen={refundModal.isOpen}
        payment={refundModal.payment}
        onClose={() => setRefundModal({ isOpen: false, payment: null })}
        onConfirmRefund={handleConfirmRefund}
      />

      {/* Modal: Official Simulated Receipt Preview */}
      <AdminPaymentReceiptModal
        isOpen={receiptModal.isOpen}
        payment={receiptModal.payment}
        onClose={() => setReceiptModal({ isOpen: false, payment: null })}
      />

      {/* Modal: User Profile Quick Preview */}
      <AdminUserProfileModal
        isOpen={userProfileModal.isOpen}
        user={userProfileModal.user}
        userType={userProfileModal.userType}
        onClose={() =>
          setUserProfileModal({ isOpen: false, user: null, userType: "client" })
        }
      />
    </div>
  );
}
