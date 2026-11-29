"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminOrdersStats from "./AdminOrdersStats";
import AdminOrdersTabs from "./AdminOrdersTabs";
import AdminOrdersFilters from "./AdminOrdersFilters";
import AdminOrdersTable from "./AdminOrdersTable";
import AdminOrdersPagination from "./AdminOrdersPagination";
import AdminOrdersEmptyState from "./AdminOrdersEmptyState";
import AdminOrderDetailsDrawer from "./AdminOrderDetailsDrawer";
import AdminOrderStatusUpdateModal from "./AdminOrderStatusUpdateModal";
import AdminOrderCancelModal from "./AdminOrderCancelModal";
import AdminOrderPaymentModal from "./AdminOrderPaymentModal";
import AdminOrderConversationModal from "./AdminOrderConversationModal";
import AdminUserProfileModal from "./AdminUserProfileModal";
import {
  INITIAL_ORDERS_DATA,
  ORDER_SUMMARY_STATS,
} from "./adminOrdersData";
import { useToast } from "@/components/ui/ToastProvider";
import { Download, Filter, ShoppingBag, Sparkles } from "lucide-react";

export default function AdminManageOrdersView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Orders State
  const [orders, setOrders] = useState(INITIAL_ORDERS_DATA);

  // Filter & Search State
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'Pending' | 'In Progress' | 'Delivered' | 'Revision Requested' | 'Completed' | 'Cancelled'
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Drawer State
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [statusModal, setStatusModal] = useState({
    isOpen: false,
    order: null,
  });

  const [cancelModal, setCancelModal] = useState({
    isOpen: false,
    order: null,
  });

  const [paymentModal, setPaymentModal] = useState({
    isOpen: false,
    order: null,
  });

  const [conversationModal, setConversationModal] = useState({
    isOpen: false,
    order: null,
  });

  const [profileModal, setProfileModal] = useState({
    isOpen: false,
    user: null,
    userType: "client",
  });

  // Dynamic Statistics
  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const activeOrders = orders.filter(
      (o) =>
        o.status === "In Progress" ||
        o.status === "Pending" ||
        o.status === "Delivered" ||
        o.status === "Revision Requested"
    ).length;
    const completedOrders = orders.filter((o) => o.status === "Completed").length;
    const cancelledOrders = orders.filter((o) => o.status === "Cancelled").length;

    return {
      totalOrders,
      activeOrders,
      completedOrders,
      cancelledOrders,
      growthPercentage: "+18.4% this month",
    };
  }, [orders]);

  // Tab counts
  const tabCounts = useMemo(() => {
    return {
      all: orders.length,
      pending: orders.filter((o) => o.status === "Pending").length,
      inProgress: orders.filter((o) => o.status === "In Progress").length,
      delivered: orders.filter((o) => o.status === "Delivered").length,
      revision: orders.filter((o) => o.status === "Revision Requested").length,
      completed: orders.filter((o) => o.status === "Completed").length,
      cancelled: orders.filter((o) => o.status === "Cancelled").length,
    };
  }, [orders]);

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // 1. Status Tab filter
      if (activeTab !== "all" && order.status !== activeTab) {
        return false;
      }

      // 2. Search query filter
      const query = searchQuery.trim().toLowerCase();
      if (query) {
        const matchesId = order.id.toLowerCase().includes(query);
        const matchesGig = order.gig.title.toLowerCase().includes(query);
        const matchesClient = order.client.name.toLowerCase().includes(query);
        const matchesFreelancer = order.freelancer.name.toLowerCase().includes(query);
        const matchesCategory = order.gig.category.toLowerCase().includes(query);

        if (!matchesId && !matchesGig && !matchesClient && !matchesFreelancer && !matchesCategory) {
          return false;
        }
      }

      // 3. Payment Status filter
      if (paymentStatus !== "all" && order.financials.paymentStatus !== paymentStatus) {
        return false;
      }

      // 4. Category filter
      if (categoryFilter !== "all" && order.gig.category !== categoryFilter) {
        return false;
      }

      // 5. Price range filter
      const amount = order.financials.orderAmount;
      if (priceRange === "under100" && amount >= 100) return false;
      if (priceRange === "100to500" && (amount < 100 || amount > 500)) return false;
      if (priceRange === "500to1000" && (amount < 500 || amount > 1000)) return false;
      if (priceRange === "over1000" && amount <= 1000) return false;

      // 6. Date range filter (sample logic)
      if (dateRange === "today" && !order.dates.orderDate.includes("Nov 28")) {
        return false;
      }

      return true;
    });
  }, [orders, activeTab, searchQuery, paymentStatus, categoryFilter, priceRange, dateRange]);

  // Paginated Slices
  const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, currentPage, pageSize]);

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
    setPaymentStatus("all");
    setPriceRange("all");
    setCategoryFilter("all");
    setGlobalSearch("");
    setCurrentPage(1);
  };

  const handleSelectOrder = (order) => {
    setSelectedOrder(order);
    setIsDrawerOpen(true);
  };

  const handleViewClientProfile = (client) => {
    setProfileModal({
      isOpen: true,
      user: client,
      userType: "client",
    });
  };

  const handleViewFreelancerProfile = (freelancer) => {
    setProfileModal({
      isOpen: true,
      user: freelancer,
      userType: "freelancer",
    });
  };

  const handleViewPaymentDetails = (order) => {
    setPaymentModal({
      isOpen: true,
      order,
    });
  };

  const handleViewConversation = (order) => {
    setConversationModal({
      isOpen: true,
      order,
    });
  };

  const handleOpenStatusModal = (order) => {
    setStatusModal({
      isOpen: true,
      order,
    });
  };

  const handleOpenCancelModal = (order) => {
    setCancelModal({
      isOpen: true,
      order,
    });
  };

  const handleConfirmStatusUpdate = (orderId, newStatus, reason) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const updated = {
            ...o,
            status: newStatus,
            dates: {
              ...o.dates,
              deliveryStatusText:
                newStatus === "Completed"
                  ? "Completed"
                  : newStatus === "Delivered"
                  ? "Delivered (Awaiting Client Review)"
                  : o.dates.deliveryStatusText,
            },
            financials: {
              ...o.financials,
              paymentStatus: newStatus === "Completed" ? "Released" : o.financials.paymentStatus,
            },
          };
          return updated;
        }
        return o;
      })
    );

    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder((prev) => ({
        ...prev,
        status: newStatus,
        financials: {
          ...prev.financials,
          paymentStatus: newStatus === "Completed" ? "Released" : prev.financials.paymentStatus,
        },
      }));
    }

    showToast(`Order #${orderId} status changed to ${newStatus}`, "success");
  };

  const handleConfirmCancel = (orderId, reason, refundType, adminNotes) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          return {
            ...o,
            status: "Cancelled",
            financials: {
              ...o.financials,
              paymentStatus: refundType === "full" ? "Refunded" : o.financials.paymentStatus,
            },
            dates: {
              ...o.dates,
              deliveryStatusText: "Cancelled",
            },
          };
        }
        return o;
      })
    );

    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder((prev) => ({
        ...prev,
        status: "Cancelled",
        financials: {
          ...prev.financials,
          paymentStatus: refundType === "full" ? "Refunded" : prev.financials.paymentStatus,
        },
      }));
    }

    showToast(`Order #${orderId} was cancelled (${refundType === "full" ? "Refunded" : "Escrow held"})`, "success");
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    const headers = [
      "Order ID",
      "Gig Title",
      "Gig Category",
      "Client Name",
      "Client Email",
      "Freelancer Name",
      "Freelancer Email",
      "Package",
      "Order Amount (USD)",
      "Platform Fee (USD)",
      "Freelancer Net (USD)",
      "Order Date",
      "Delivery Due Date",
      "Status",
      "Payment Status",
      "Payment Method",
    ];

    const rows = filteredOrders.map((o) => [
      o.id,
      `"${o.gig.title.replace(/"/g, '""')}"`,
      o.gig.category,
      `"${o.client.name.replace(/"/g, '""')}"`,
      o.client.email,
      `"${o.freelancer.name.replace(/"/g, '""')}"`,
      o.freelancer.email,
      o.package.name,
      o.financials.orderAmount.toFixed(2),
      o.financials.platformFee.toFixed(2),
      o.financials.freelancerEarnings.toFixed(2),
      o.dates.orderDate,
      o.dates.deliveryDate,
      o.status,
      o.financials.paymentStatus,
      `"${o.financials.paymentMethod.replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `gigmarket-orders-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("Orders database exported to CSV", "success");
  };

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Fixed Left Sidebar (active: orders) */}
      <SuperAdminSidebar
        activeNav="orders"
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
                  Orders Management
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-800 text-xs font-bold border border-violet-200 shadow-2xs">
                  <ShoppingBag className="w-3.5 h-3.5 text-violet-600" />
                  <span>Escrow Transactions</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                Monitor and manage all client purchases, milestone deliverables, and freelancer orders.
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
                <span>Filter</span>
              </button>

              <button
                type="button"
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs shadow-violet-500/20 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Orders</span>
              </button>
            </div>
          </div>

          {/* 3. Statistics Cards */}
          <AdminOrdersStats stats={stats} />

          {/* 4. Order Status Tabs */}
          <AdminOrdersTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            counts={tabCounts}
          />

          {/* 5. Filters & Search Toolbar */}
          <AdminOrdersFilters
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            paymentStatus={paymentStatus}
            onPaymentStatusChange={setPaymentStatus}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            isFiltersOpen={isFiltersOpen}
            onToggleFilters={() => setIsFiltersOpen((prev) => !prev)}
            onResetFilters={handleResetFilters}
            onExportCSV={handleExportCSV}
            totalResults={filteredOrders.length}
          />

          {/* 6. Orders Table or Empty State */}
          {filteredOrders.length === 0 ? (
            <AdminOrdersEmptyState
              searchQuery={searchQuery}
              activeTab={activeTab}
              hasFilters={
                dateRange !== "all" ||
                paymentStatus !== "all" ||
                priceRange !== "all" ||
                categoryFilter !== "all"
              }
              onResetFilters={handleResetFilters}
            />
          ) : (
            <AdminOrdersTable
              orders={paginatedOrders}
              onSelectOrder={handleSelectOrder}
              onViewClientProfile={handleViewClientProfile}
              onViewFreelancerProfile={handleViewFreelancerProfile}
              onViewPaymentDetails={handleViewPaymentDetails}
              onViewConversation={handleViewConversation}
              onUpdateOrderStatus={handleOpenStatusModal}
              onCancelOrder={handleOpenCancelModal}
            />
          )}

          {/* 7. Pagination */}
          {filteredOrders.length > 0 && (
            <AdminOrdersPagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={filteredOrders.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={(newSize) => {
                setPageSize(newSize);
                setCurrentPage(1);
              }}
            />
          )}
        </main>
      </div>

      {/* Side Panel Drawer: Order Details */}
      <AdminOrderDetailsDrawer
        order={selectedOrder}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedOrder(null);
        }}
        onViewClientProfile={handleViewClientProfile}
        onViewFreelancerProfile={handleViewFreelancerProfile}
        onViewPaymentDetails={handleViewPaymentDetails}
        onViewConversation={handleViewConversation}
        onUpdateStatus={handleOpenStatusModal}
        onCancelOrder={handleOpenCancelModal}
      />

      {/* Modal: Update Order Status */}
      <AdminOrderStatusUpdateModal
        isOpen={statusModal.isOpen}
        order={statusModal.order}
        onClose={() => setStatusModal({ isOpen: false, order: null })}
        onConfirmUpdate={handleConfirmStatusUpdate}
      />

      {/* Modal: Cancel Order with Rules Check */}
      <AdminOrderCancelModal
        isOpen={cancelModal.isOpen}
        order={cancelModal.order}
        onClose={() => setCancelModal({ isOpen: false, order: null })}
        onConfirmCancel={handleConfirmCancel}
      />

      {/* Modal: Payment Details & Escrow */}
      <AdminOrderPaymentModal
        isOpen={paymentModal.isOpen}
        order={paymentModal.order}
        onClose={() => setPaymentModal({ isOpen: false, order: null })}
      />

      {/* Modal: Order Conversation */}
      <AdminOrderConversationModal
        isOpen={conversationModal.isOpen}
        order={conversationModal.order}
        onClose={() => setConversationModal({ isOpen: false, order: null })}
      />

      {/* Modal: User Profile Quick Preview */}
      <AdminUserProfileModal
        isOpen={profileModal.isOpen}
        user={profileModal.user}
        userType={profileModal.userType}
        onClose={() =>
          setProfileModal({ isOpen: false, user: null, userType: "client" })
        }
      />
    </div>
  );
}
