"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Sparkles, ShieldCheck } from "lucide-react";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import OrdersStatsCards from "./OrdersStatsCards";
import OrdersTabs from "./OrdersTabs";
import OrdersFilters from "./OrdersFilters";
import OrdersTable from "./OrdersTable";
import OrdersPagination from "./OrdersPagination";
import OrdersEmptyState from "./OrdersEmptyState";
import NewOrderActionModal from "./NewOrderActionModal";
import UpdateProgressModal from "./UpdateProgressModal";
import DeliverWorkModal from "./DeliverWorkModal";
import ViewDeliveryModal from "./ViewDeliveryModal";
import ViewRequirementsModal from "./ViewRequirementsModal";
import { INITIAL_FREELANCER_ORDERS } from "./ordersData";
import { useToast } from "@/components/ui/ToastProvider";

export default function FreelancerOrdersView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Orders State
  const [orders, setOrders] = useState(INITIAL_FREELANCER_ORDERS);

  // Tab State
  const [activeTab, setActiveTab] = useState("all");

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [sortOption, setSortOption] = useState("newest");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Modal State
  const [actionOrder, setActionOrder] = useState(null);
  const [actionType, setActionType] = useState("accept"); // 'accept' | 'reject'
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);

  const [progressOrder, setProgressOrder] = useState(null);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);

  const [deliverOrder, setDeliverOrder] = useState(null);
  const [isDeliverModalOpen, setIsDeliverModalOpen] = useState(false);

  const [viewDeliveryOrder, setViewDeliveryOrder] = useState(null);
  const [isViewDeliveryOpen, setIsViewDeliveryOpen] = useState(false);

  const [viewReqOrder, setViewReqOrder] = useState(null);
  const [isViewReqOpen, setIsViewReqOpen] = useState(false);

  // Counts by tab
  const tabCounts = useMemo(() => {
    return {
      all: orders.length,
      new: orders.filter((o) => o.status === "New Request").length,
      in_progress: orders.filter((o) => o.status === "In Progress").length,
      delivered: orders.filter((o) => o.status === "Delivered").length,
      completed: orders.filter((o) => o.status === "Completed").length,
      cancelled: orders.filter((o) => o.status === "Cancelled").length,
    };
  }, [orders]);

  // Filtered & Sorted Orders
  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        // Tab filter
        if (activeTab === "new" && order.status !== "New Request") return false;
        if (activeTab === "in_progress" && order.status !== "In Progress") return false;
        if (activeTab === "delivered" && order.status !== "Delivered") return false;
        if (activeTab === "completed" && order.status !== "Completed") return false;
        if (activeTab === "cancelled" && order.status !== "Cancelled") return false;

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchId = order.id.toLowerCase().includes(q);
          const matchClient = order.client.name.toLowerCase().includes(q);
          const matchCompany = order.client.company.toLowerCase().includes(q);
          const matchGig = order.gigTitle.toLowerCase().includes(q);
          if (!matchId && !matchClient && !matchCompany && !matchGig) return false;
        }

        // Date filter
        if (dateFilter === "7days") {
          // sample: keep orders from Nov 20 onwards
          if (!order.orderDate.includes("Nov 2") && !order.orderDate.includes("Nov 3")) return false;
        }

        return true;
      })
      .sort((a, b) => {
        switch (sortOption) {
          case "newest":
            return new Date(b.orderDate) - new Date(a.orderDate);
          case "oldest":
            return new Date(a.orderDate) - new Date(b.orderDate);
          case "deadline_earliest":
            return a.daysRemaining - b.daysRemaining;
          case "deadline_latest":
            return b.daysRemaining - a.daysRemaining;
          case "amount_highest":
            return b.amount - a.amount;
          case "amount_lowest":
            return a.amount - b.amount;
          default:
            return 0;
        }
      });
  }, [orders, activeTab, searchQuery, dateFilter, sortOption]);

  // Pagination calculation
  const totalItems = filteredOrders.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredOrders.slice(start, start + itemsPerPage);
  }, [filteredOrders, currentPage, itemsPerPage]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || dateFilter !== "all" || sortOption !== "newest";

  function handleResetFilters() {
    setSearchQuery("");
    setDateFilter("all");
    setSortOption("newest");
    setCurrentPage(1);
    showToast("Filters reset to default.", "info");
  }

  // Handle Accept or Reject
  function handleConfirmAction(order, type, reason) {
    if (type === "accept") {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === order.id
            ? {
                ...o,
                status: "In Progress",
                progress: 10,
                milestone: "Order accepted. Initial project scaffolding initiated.",
              }
            : o
        )
      );
      showToast(`Order #${order.id} accepted! The project is now In Progress.`, "success");
    } else {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === order.id
            ? {
                ...o,
                status: "Cancelled",
                clientReviewStatus: "Declined by freelancer: " + (reason || "Schedule conflict"),
              }
            : o
        )
      );
      showToast(`Order #${order.id} has been declined.`, "info");
    }
    setIsActionModalOpen(false);
  }

  // Handle Update Progress
  function handleSaveProgress(orderId, progress, milestone) {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              progress,
              milestone,
            }
          : o
      )
    );
    showToast(`Order #${orderId} progress updated to ${progress}%!`, "success");
  }

  // Handle Confirm Delivery
  function handleConfirmDelivery(orderId, deliveryData) {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: "Delivered",
              progress: 100,
              deliveredAt: deliveryData.deliveredAt,
              deliveryNote: deliveryData.deliveryNote,
              deliveryFile: deliveryData.deliveryFile,
              deliveryUrl: deliveryData.deliveryUrl,
              clientReviewStatus: "Under Client Review (3 days left for auto-release)",
            }
          : o
      )
    );
    showToast(`Work delivered for Order #${orderId}! Client notified.`, "success");
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: orders) */}
      <FreelancerDashboardSidebar
        activeNav="orders"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Manage Orders Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* 2. Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Manage Orders
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200">
                  <Sparkles className="w-3 h-3 text-violet-500" />
                  <span>{orders.length} Active Records</span>
                </span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1">
                Track incoming requests, manage active projects, and deliver work to clients.
              </p>
            </div>

            {/* Escrow guarantee note */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-slate-200 shadow-2xs self-start sm:self-auto text-xs text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Smart Escrow Protection Active</span>
            </div>
          </div>

          {/* 3. Order Statistics (5 Summary Cards) */}
          <OrdersStatsCards orders={orders} />

          {/* 4. Order Tabs */}
          <OrdersTabs
            activeTab={activeTab}
            onTabChange={(tabId) => {
              setActiveTab(tabId);
              setCurrentPage(1);
            }}
            counts={tabCounts}
          />

          {/* 5. Search and Filters */}
          <OrdersFilters
            searchQuery={searchQuery}
            onSearchChange={(q) => {
              setSearchQuery(q);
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

          {/* 6. Orders Table or 10. Empty State */}
          {paginatedOrders.length > 0 ? (
            <div className="space-y-4">
              <OrdersTable
                orders={paginatedOrders}
                onAcceptOrder={(order) => {
                  setActionOrder(order);
                  setActionType("accept");
                  setIsActionModalOpen(true);
                }}
                onRejectOrder={(order) => {
                  setActionOrder(order);
                  setActionType("reject");
                  setIsActionModalOpen(true);
                }}
                onUpdateProgress={(order) => {
                  setProgressOrder(order);
                  setIsProgressModalOpen(true);
                }}
                onDeliverWork={(order) => {
                  setDeliverOrder(order);
                  setIsDeliverModalOpen(true);
                }}
                onViewRequirements={(order) => {
                  setViewReqOrder(order);
                  setIsViewReqOpen(true);
                }}
                onViewDelivery={(order) => {
                  setViewDeliveryOrder(order);
                  setIsViewDeliveryOpen(true);
                }}
                onViewOrderDetails={(order) => {
                  window.location.href = `/dashboard/freelancer/orders/${order.id}`;
                }}
              />

              {/* 11. Pagination */}
              <OrdersPagination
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
            <OrdersEmptyState
              isFiltered={hasActiveFilters || activeTab !== "all"}
              onResetFilters={handleResetFilters}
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

      {/* 7. New Order Action Confirmation Modal */}
      <NewOrderActionModal
        isOpen={isActionModalOpen}
        onClose={() => setIsActionModalOpen(false)}
        order={actionOrder}
        actionType={actionType}
        onConfirm={handleConfirmAction}
      />

      {/* 8. Update Progress Modal */}
      <UpdateProgressModal
        isOpen={isProgressModalOpen}
        onClose={() => setIsProgressModalOpen(false)}
        order={progressOrder}
        onSaveProgress={handleSaveProgress}
      />

      {/* 8. Deliver Work Modal */}
      <DeliverWorkModal
        isOpen={isDeliverModalOpen}
        onClose={() => setIsDeliverModalOpen(false)}
        order={deliverOrder}
        onConfirmDelivery={handleConfirmDelivery}
      />

      {/* 9. View Delivery Modal */}
      <ViewDeliveryModal
        isOpen={isViewDeliveryOpen}
        onClose={() => setIsViewDeliveryOpen(false)}
        order={viewDeliveryOrder}
      />

      {/* View Requirements Modal */}
      <ViewRequirementsModal
        isOpen={isViewReqOpen}
        onClose={() => setIsViewReqOpen(false)}
        order={viewReqOrder}
      />
    </div>
  );
}
