"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminFreelancersStats from "./AdminFreelancersStats";
import AdminFreelancersFilters from "./AdminFreelancersFilters";
import AdminFreelancersTable from "./AdminFreelancersTable";
import AdminFreelancersEmptyState from "./AdminFreelancersEmptyState";
import AdminFreelancersPagination from "./AdminFreelancersPagination";
import AdminFreelancerDetailsSidePanel from "./AdminFreelancerDetailsSidePanel";
import AdminFreelancerEditModal from "./AdminFreelancerEditModal";
import AdminFreelancerActionConfirmModal from "./AdminFreelancerActionConfirmModal";
import AdminFreelancerReadOnlyDashboardModal from "./AdminFreelancerReadOnlyDashboardModal";
import AdminFreelancerGigsModal from "./AdminFreelancerGigsModal";
import AdminFreelancerOrdersModal from "./AdminFreelancerOrdersModal";
import {
  FREELANCER_STATS,
  INITIAL_FREELANCERS_DATA,
} from "./adminFreelancersData";
import { useToast } from "@/components/ui/ToastProvider";
import { Briefcase, Download, Filter, Sparkles, UserCheck } from "lucide-react";

export default function AdminManageFreelancersView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Freelancers Data State
  const [freelancers, setFreelancers] = useState(INITIAL_FREELANCERS_DATA);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'Active' | 'Suspended' | 'Blocked'
  const [verificationFilter, setVerificationFilter] = useState("all"); // 'all' | 'Verified' | 'Pending' | 'Unverified'
  const [skillFilter, setSkillFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all"); // 'all' | '4.8' | '4.5' | '4.0'
  const [dateFilter, setDateFilter] = useState("all"); // 'all' | '7days' | '30days' | 'thisYear'
  const [sortBy, setSortBy] = useState("newest"); // 'newest' | 'oldest' | 'earnings' | 'rating' | 'orders' | 'name'

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Drawers State
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [editingFreelancer, setEditingFreelancer] = useState(null);
  const [actionConfirm, setActionConfirm] = useState({
    isOpen: false,
    freelancer: null,
    type: null, // 'suspend' | 'reactivate' | 'block' | 'unblock'
  });
  const [dashboardInspectFreelancer, setDashboardInspectFreelancer] = useState(null);
  const [gigsModalFreelancer, setGigsModalFreelancer] = useState(null);
  const [ordersModalFreelancer, setOrdersModalFreelancer] = useState(null);

  // Combined search term (header or table filter)
  const activeSearch = searchQuery || globalSearch;

  // Filter & Sort Logic
  const filteredFreelancers = useMemo(() => {
    let result = [...freelancers];

    // 1. Search Query
    if (activeSearch.trim()) {
      const q = activeSearch.toLowerCase().trim();
      result = result.filter(
        (fl) =>
          fl.name.toLowerCase().includes(q) ||
          fl.email.toLowerCase().includes(q) ||
          fl.id.toLowerCase().includes(q) ||
          fl.title.toLowerCase().includes(q) ||
          (fl.location && fl.location.toLowerCase().includes(q)) ||
          fl.skills.some((s) => s.toLowerCase().includes(q))
      );
    }

    // 2. Account Status Filter
    if (statusFilter !== "all") {
      result = result.filter((fl) => fl.accountStatus === statusFilter);
    }

    // 3. Verification Filter
    if (verificationFilter !== "all") {
      result = result.filter((fl) => fl.verificationStatus === verificationFilter);
    }

    // 4. Skills Filter
    if (skillFilter !== "all") {
      result = result.filter((fl) =>
        fl.skills.some((sk) => sk.toLowerCase().includes(skillFilter.toLowerCase()))
      );
    }

    // 5. Rating Filter
    if (ratingFilter !== "all") {
      const minRating = parseFloat(ratingFilter);
      result = result.filter((fl) => fl.averageRating >= minRating);
    }

    // 6. Registration Date Filter
    if (dateFilter === "7days") {
      result = result.filter(
        (fl) => fl.joinedDate.includes("Nov 2026") || fl.lastActive.includes("ago")
      );
    } else if (dateFilter === "30days") {
      result = result.filter(
        (fl) =>
          fl.joinedDate.includes("Nov 2026") ||
          fl.joinedDate.includes("Oct 2026") ||
          fl.lastActive.includes("ago")
      );
    } else if (dateFilter === "thisYear") {
      result = result.filter((fl) => fl.joinedDate.includes("2024") || fl.joinedDate.includes("2026"));
    }

    // 7. Sorting
    result.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "earnings") {
        return b.earnings.total - a.earnings.total;
      }
      if (sortBy === "rating") {
        return b.averageRating - a.averageRating;
      }
      if (sortBy === "orders") {
        return b.completedOrders - a.completedOrders;
      }
      if (sortBy === "oldest") {
        return a.id.localeCompare(b.id);
      }
      // 'newest' default
      return b.id.localeCompare(a.id);
    });

    return result;
  }, [
    freelancers,
    activeSearch,
    statusFilter,
    verificationFilter,
    skillFilter,
    ratingFilter,
    dateFilter,
    sortBy,
  ]);

  // Reset all filters
  function handleResetFilters() {
    setSearchQuery("");
    setGlobalSearch("");
    setStatusFilter("all");
    setVerificationFilter("all");
    setSkillFilter("all");
    setRatingFilter("all");
    setDateFilter("all");
    setSortBy("newest");
    setCurrentPage(1);
    showToast("Filters reset to default view", "info");
  }

  // Export CSV
  function handleExportCSV() {
    try {
      const headers = [
        "Freelancer ID",
        "Name",
        "Email",
        "Phone",
        "Location",
        "Title",
        "Hourly Rate",
        "Skills",
        "Account Status",
        "Verification Status",
        "Total Gigs",
        "Completed Orders",
        "Rating",
        "Total Earnings",
        "Joined Date",
      ];

      const rows = filteredFreelancers.map((fl) => [
        fl.id,
        `"${fl.name.replace(/"/g, '""')}"`,
        fl.email,
        fl.phone,
        `"${fl.location || ""}"`,
        `"${(fl.title || "").replace(/"/g, '""')}"`,
        fl.hourlyRate,
        `"${fl.skills.join("; ")}"`,
        fl.accountStatus,
        fl.verificationStatus,
        fl.totalGigs,
        fl.completedOrders,
        fl.averageRating,
        fl.earnings.total,
        fl.joinedDate,
      ]);

      const csvContent =
        "data:text/csv;charset=utf-8," +
        [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute(
        "download",
        `GigMarket_Freelancers_${new Date().toISOString().slice(0, 10)}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast(`Exported ${filteredFreelancers.length} freelancers to CSV`, "success");
    } catch {
      showToast("Failed to generate CSV export", "error");
    }
  }

  // Save edited freelancer
  function handleSaveEditedFreelancer(updated) {
    setFreelancers((prev) =>
      prev.map((fl) => (fl.id === updated.id ? updated : fl))
    );
    if (selectedFreelancer?.id === updated.id) {
      setSelectedFreelancer(updated);
    }
  }

  // Handle action confirmation (suspend, reactivate, block, unblock)
  function handleConfirmAction(freelancerId, actionType, details) {
    let nextStatus = "Active";
    if (actionType === "suspend") nextStatus = "Suspended";
    if (actionType === "block") nextStatus = "Blocked";
    if (actionType === "reactivate" || actionType === "unblock") nextStatus = "Active";

    setFreelancers((prev) =>
      prev.map((fl) =>
        fl.id === freelancerId ? { ...fl, accountStatus: nextStatus } : fl
      )
    );

    if (selectedFreelancer?.id === freelancerId) {
      setSelectedFreelancer((prev) => ({ ...prev, accountStatus: nextStatus }));
    }

    const actionLabel =
      actionType === "suspend"
        ? "suspended"
        : actionType === "block"
        ? "blocked permanently"
        : "reactivated";

    showToast(`Freelancer ${freelancerId} has been ${actionLabel}`, "success");
  }

  // Pagination Slice
  const totalItems = filteredFreelancers.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedFreelancers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredFreelancers.slice(start, start + pageSize);
  }, [filteredFreelancers, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Fixed Left Sidebar (active: freelancers) */}
      <SuperAdminSidebar
        activeNav="freelancers"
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
                  Freelancers Management
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold border border-violet-100 shadow-2xs">
                  <UserCheck className="w-3.5 h-3.5 text-violet-600" />
                  <span>Specialists Directory</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                Monitor and manage all registered freelancers on the platform.
              </p>
            </div>

            {/* Top Quick Actions */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold shadow-2xs transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-violet-600" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* 3. Statistics Cards */}
          <AdminFreelancersStats stats={FREELANCER_STATS} />

          {/* 4. Filter Toolbar & Search */}
          <AdminFreelancersFilters
            searchQuery={searchQuery}
            onSearchChange={(q) => {
              setSearchQuery(q);
              setCurrentPage(1);
            }}
            statusFilter={statusFilter}
            onStatusFilterChange={(s) => {
              setStatusFilter(s);
              setCurrentPage(1);
            }}
            verificationFilter={verificationFilter}
            onVerificationFilterChange={(v) => {
              setVerificationFilter(v);
              setCurrentPage(1);
            }}
            skillFilter={skillFilter}
            onSkillFilterChange={(sk) => {
              setSkillFilter(sk);
              setCurrentPage(1);
            }}
            ratingFilter={ratingFilter}
            onRatingFilterChange={(r) => {
              setRatingFilter(r);
              setCurrentPage(1);
            }}
            dateFilter={dateFilter}
            onDateFilterChange={(d) => {
              setDateFilter(d);
              setCurrentPage(1);
            }}
            sortBy={sortBy}
            onSortChange={(sb) => {
              setSortBy(sb);
              setCurrentPage(1);
            }}
            onResetFilters={handleResetFilters}
            onExportCSV={handleExportCSV}
            totalResults={filteredFreelancers.length}
          />

          {/* 5. Freelancers Data Table OR Empty State */}
          {paginatedFreelancers.length === 0 ? (
            <AdminFreelancersEmptyState onResetFilters={handleResetFilters} />
          ) : (
            <div className="space-y-4">
              <AdminFreelancersTable
                freelancers={paginatedFreelancers}
                onSelectFreelancer={(fl) => setSelectedFreelancer(fl)}
                onViewDashboard={(fl) => setDashboardInspectFreelancer(fl)}
                onViewGigs={(fl) => setGigsModalFreelancer(fl)}
                onViewOrders={(fl) => setOrdersModalFreelancer(fl)}
                onEditProfile={(fl) => setEditingFreelancer(fl)}
                onTriggerSuspend={(fl) =>
                  setActionConfirm({ isOpen: true, freelancer: fl, type: "suspend" })
                }
                onTriggerReactivate={(fl) =>
                  setActionConfirm({ isOpen: true, freelancer: fl, type: "reactivate" })
                }
                onTriggerBlock={(fl) =>
                  setActionConfirm({ isOpen: true, freelancer: fl, type: "block" })
                }
                onTriggerUnblock={(fl) =>
                  setActionConfirm({ isOpen: true, freelancer: fl, type: "unblock" })
                }
              />

              {/* 6. Pagination Controls */}
              <AdminFreelancersPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(p) => setCurrentPage(p)}
                totalItems={totalItems}
                pageSize={pageSize}
                onPageSizeChange={(sz) => {
                  setPageSize(sz);
                  setCurrentPage(1);
                }}
              />
            </div>
          )}
        </main>
      </div>

      {/* 7. Slide-out Freelancer Details Panel */}
      {selectedFreelancer && (
        <AdminFreelancerDetailsSidePanel
          freelancer={selectedFreelancer}
          onClose={() => setSelectedFreelancer(null)}
          onManageAsFreelancer={(fl) => setDashboardInspectFreelancer(fl)}
          onEditProfile={(fl) => setEditingFreelancer(fl)}
          onTriggerSuspend={(fl) =>
            setActionConfirm({ isOpen: true, freelancer: fl, type: "suspend" })
          }
          onTriggerReactivate={(fl) =>
            setActionConfirm({ isOpen: true, freelancer: fl, type: "reactivate" })
          }
          onTriggerBlock={(fl) =>
            setActionConfirm({ isOpen: true, freelancer: fl, type: "block" })
          }
          onTriggerUnblock={(fl) =>
            setActionConfirm({ isOpen: true, freelancer: fl, type: "unblock" })
          }
          onViewGigs={(fl) => setGigsModalFreelancer(fl)}
          onViewOrders={(fl) => setOrdersModalFreelancer(fl)}
        />
      )}

      {/* 8. Edit Freelancer Record Modal */}
      <AdminFreelancerEditModal
        isOpen={Boolean(editingFreelancer)}
        onClose={() => setEditingFreelancer(null)}
        freelancer={editingFreelancer}
        onSave={handleSaveEditedFreelancer}
      />

      {/* 9. Action Confirmation Modal (Suspend, Block, Reactivate) */}
      <AdminFreelancerActionConfirmModal
        isOpen={actionConfirm.isOpen}
        onClose={() =>
          setActionConfirm({ isOpen: false, freelancer: null, type: null })
        }
        freelancer={actionConfirm.freelancer}
        actionType={actionConfirm.type}
        onConfirm={handleConfirmAction}
      />

      {/* 10. Read-Only Admin Dashboard Inspection Modal */}
      <AdminFreelancerReadOnlyDashboardModal
        isOpen={Boolean(dashboardInspectFreelancer)}
        onClose={() => setDashboardInspectFreelancer(null)}
        freelancer={dashboardInspectFreelancer}
      />

      {/* 11. View Gigs Modal */}
      <AdminFreelancerGigsModal
        isOpen={Boolean(gigsModalFreelancer)}
        onClose={() => setGigsModalFreelancer(null)}
        freelancer={gigsModalFreelancer}
      />

      {/* 12. View Orders Modal */}
      <AdminFreelancerOrdersModal
        isOpen={Boolean(ordersModalFreelancer)}
        onClose={() => setOrdersModalFreelancer(null)}
        freelancer={ordersModalFreelancer}
      />
    </div>
  );
}
