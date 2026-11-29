"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminGigsStats from "./AdminGigsStats";
import AdminGigsFilters from "./AdminGigsFilters";
import AdminGigsTable from "./AdminGigsTable";
import AdminGigsEmptyState from "./AdminGigsEmptyState";
import AdminGigsPagination from "./AdminGigsPagination";
import AdminGigDetailsSidePanel from "./AdminGigDetailsSidePanel";
import AdminGigEditModal from "./AdminGigEditModal";
import AdminGigActionConfirmModal from "./AdminGigActionConfirmModal";
import AdminPublicGigPreviewModal from "./AdminPublicGigPreviewModal";
import {
  GIG_STATS,
  INITIAL_GIGS_DATA,
} from "./adminGigsData";
import { useToast } from "@/components/ui/ToastProvider";
import { Download, Filter, Package, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminManageGigsView() {
  const router = useRouter();
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Gigs Data State
  const [gigs, setGigs] = useState(INITIAL_GIGS_DATA);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'Published' | 'Approved' | 'Pending' | 'Draft' | 'Suspended' | 'Rejected'
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all"); // 'all' | 'under200' | '200-500' | '500-1000' | '1000plus'
  const [ratingFilter, setRatingFilter] = useState("all"); // 'all' | '4.8' | '4.5' | '4.0'
  const [dateFilter, setDateFilter] = useState("all"); // 'all' | '7days' | '30days' | 'thisYear'
  const [sortBy, setSortBy] = useState("newest"); // 'newest' | 'oldest' | 'priceHigh' | 'priceLow' | 'orders' | 'rating' | 'title'

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Panels State
  const [selectedGig, setSelectedGig] = useState(null);
  const [editingGig, setEditingGig] = useState(null);
  const [actionConfirm, setActionConfirm] = useState({
    isOpen: false,
    gig: null,
    type: null, // 'suspend' | 'delete' | 'restore' | 'publish' | 'reject'
  });
  const [previewGig, setPreviewGig] = useState(null);

  // Combined search term
  const activeSearch = searchQuery || globalSearch;

  // Filter & Sort Logic
  const filteredGigs = useMemo(() => {
    let result = [...gigs];

    // 1. Search Query
    if (activeSearch.trim()) {
      const q = activeSearch.toLowerCase().trim();
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.id.toLowerCase().includes(q) ||
          g.freelancer.name.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // 2. Status Filter
    if (statusFilter !== "all") {
      result = result.filter((g) => g.status === statusFilter);
    }

    // 3. Category Filter
    if (categoryFilter !== "all") {
      result = result.filter((g) => g.category === categoryFilter);
    }

    // 4. Price Filter
    if (priceFilter === "under200") {
      result = result.filter((g) => g.startingPrice < 200);
    } else if (priceFilter === "200-500") {
      result = result.filter((g) => g.startingPrice >= 200 && g.startingPrice <= 500);
    } else if (priceFilter === "500-1000") {
      result = result.filter((g) => g.startingPrice >= 500 && g.startingPrice <= 1000);
    } else if (priceFilter === "1000plus") {
      result = result.filter((g) => g.startingPrice > 1000);
    }

    // 5. Rating Filter
    if (ratingFilter !== "all") {
      const minRating = parseFloat(ratingFilter);
      result = result.filter((g) => g.averageRating >= minRating);
    }

    // 6. Creation Date Filter
    if (dateFilter === "7days") {
      result = result.filter(
        (g) => g.createdDate.includes("Nov 2026")
      );
    } else if (dateFilter === "30days") {
      result = result.filter(
        (g) => g.createdDate.includes("Nov 2026") || g.createdDate.includes("Oct 2026")
      );
    } else if (dateFilter === "thisYear") {
      result = result.filter(
        (g) => g.createdDate.includes("2024") || g.createdDate.includes("2026")
      );
    }

    // 7. Sorting
    result.sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "priceHigh") {
        return b.startingPrice - a.startingPrice;
      }
      if (sortBy === "priceLow") {
        return a.startingPrice - b.startingPrice;
      }
      if (sortBy === "orders") {
        return b.totalOrders - a.totalOrders;
      }
      if (sortBy === "rating") {
        return b.averageRating - a.averageRating;
      }
      if (sortBy === "oldest") {
        return a.id.localeCompare(b.id);
      }
      // 'newest' default
      return b.id.localeCompare(a.id);
    });

    return result;
  }, [
    gigs,
    activeSearch,
    statusFilter,
    categoryFilter,
    priceFilter,
    ratingFilter,
    dateFilter,
    sortBy,
  ]);

  // Reset Filters
  function handleResetFilters() {
    setSearchQuery("");
    setGlobalSearch("");
    setStatusFilter("all");
    setCategoryFilter("all");
    setPriceFilter("all");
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
        "Gig ID",
        "Title",
        "Freelancer",
        "Category",
        "Subcategory",
        "Starting Price",
        "Status",
        "Total Orders",
        "Completed Orders",
        "Average Rating",
        "Reviews Count",
        "Created Date",
      ];

      const rows = filteredGigs.map((g) => [
        g.id,
        `"${g.title.replace(/"/g, '""')}"`,
        `"${g.freelancer.name.replace(/"/g, '""')}"`,
        g.category,
        `"${g.subcategory || ""}"`,
        g.startingPrice,
        g.status,
        g.totalOrders,
        g.completedOrders,
        g.averageRating,
        g.totalReviews,
        g.createdDate,
      ]);

      const csvContent =
        "data:text/csv;charset=utf-8," +
        [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute(
        "download",
        `GigMarket_Catalog_${new Date().toISOString().slice(0, 10)}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast(`Exported ${filteredGigs.length} gigs to CSV`, "success");
    } catch {
      showToast("Failed to generate CSV export", "error");
    }
  }

  // Save edited gig
  function handleSaveEditedGig(updated) {
    setGigs((prev) =>
      prev.map((g) => (g.id === updated.id ? updated : g))
    );
    if (selectedGig?.id === updated.id) {
      setSelectedGig(updated);
    }
  }

  // Handle Action Confirm (Suspend, Delete, Restore, Publish, Reject)
  function handleConfirmAction(gigId, actionType, details) {
    if (actionType === "delete") {
      setGigs((prev) => prev.filter((g) => g.id !== gigId));
      if (selectedGig?.id === gigId) setSelectedGig(null);
      showToast(`Gig ${gigId} deleted permanently from catalog`, "info");
      return;
    }

    let nextStatus = "Published";
    if (actionType === "suspend") nextStatus = "Suspended";
    if (actionType === "reject") nextStatus = "Rejected";
    if (actionType === "restore" || actionType === "publish") nextStatus = "Published";

    const reasonNote = details?.notes ? `${details.reason}: ${details.notes}` : details?.reason || "";

    setGigs((prev) =>
      prev.map((g) =>
        g.id === gigId
          ? {
              ...g,
              status: nextStatus,
              moderationReason: reasonNote || g.moderationReason,
            }
          : g
      )
    );

    if (selectedGig?.id === gigId) {
      setSelectedGig((prev) => ({
        ...prev,
        status: nextStatus,
        moderationReason: reasonNote || prev.moderationReason,
      }));
    }

    const actionLabel =
      actionType === "suspend"
        ? "suspended"
        : actionType === "reject"
        ? "rejected"
        : actionType === "restore"
        ? "restored"
        : "published";

    showToast(`Gig ${gigId} has been ${actionLabel}`, "success");
  }

  // Quick Action Handlers for Side Panel & Table
  function handlePublishGigDirect(gig) {
    handleConfirmAction(gig.id, "publish", {});
  }

  function handleRestoreGigDirect(gig) {
    handleConfirmAction(gig.id, "restore", {});
  }

  function handleTriggerSuspend(gig, details = {}) {
    if (details.reason) {
      handleConfirmAction(gig.id, "suspend", details);
    } else {
      setActionConfirm({ isOpen: true, gig, type: "suspend" });
    }
  }

  function handleTriggerReject(gig, details = {}) {
    if (details.reason) {
      handleConfirmAction(gig.id, "reject", details);
    } else {
      setActionConfirm({ isOpen: true, gig, type: "reject" });
    }
  }

  function handleTriggerDelete(gig) {
    setActionConfirm({ isOpen: true, gig, type: "delete" });
  }

  // Pagination Slice
  const totalItems = filteredGigs.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedGigs = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredGigs.slice(start, start + pageSize);
  }, [filteredGigs, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Fixed Left Sidebar (active: gigs) */}
      <SuperAdminSidebar
        activeNav="gigs"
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
                  Manage Gigs
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold border border-violet-100 shadow-2xs">
                  <Package className="w-3.5 h-3.5 text-violet-600" />
                  <span>Marketplace Catalog</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                View, monitor, and manage all gigs published on the marketplace.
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
          <AdminGigsStats stats={GIG_STATS} />

          {/* 4. Filter Toolbar & Search */}
          <AdminGigsFilters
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
            categoryFilter={categoryFilter}
            onCategoryFilterChange={(c) => {
              setCategoryFilter(c);
              setCurrentPage(1);
            }}
            priceFilter={priceFilter}
            onPriceFilterChange={(p) => {
              setPriceFilter(p);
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
            totalResults={filteredGigs.length}
          />

          {/* 5. Gigs Data Table OR Empty State */}
          {paginatedGigs.length === 0 ? (
            <AdminGigsEmptyState onResetFilters={handleResetFilters} />
          ) : (
            <div className="space-y-4">
              <AdminGigsTable
                gigs={paginatedGigs}
                onSelectGig={(gig) => setSelectedGig(gig)}
                onViewPublicGig={(gig) => setPreviewGig(gig)}
                onViewFreelancerProfile={(freelancer) => {
                  showToast(`Viewing specialist ${freelancer.name}...`, "info");
                  router.push("/admin/freelancers");
                }}
                onEditGig={(gig) => setEditingGig(gig)}
                onPublishGig={handlePublishGigDirect}
                onSuspendGig={(gig) => handleTriggerSuspend(gig)}
                onRestoreGig={handleRestoreGigDirect}
                onDeleteGig={(gig) => handleTriggerDelete(gig)}
              />

              {/* 6. Pagination Controls */}
              <AdminGigsPagination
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

      {/* 7. Slide-out Gig Details Panel */}
      {selectedGig && (
        <AdminGigDetailsSidePanel
          gig={selectedGig}
          onClose={() => setSelectedGig(null)}
          onViewPublicGig={(gig) => setPreviewGig(gig)}
          onViewFreelancerProfile={(freelancer) => {
            showToast(`Viewing specialist ${freelancer.name}...`, "info");
            router.push("/admin/freelancers");
          }}
          onEditGig={(gig) => setEditingGig(gig)}
          onPublishGig={handlePublishGigDirect}
          onSuspendGig={(gig, details) => handleTriggerSuspend(gig, details)}
          onRejectGig={(gig, details) => handleTriggerReject(gig, details)}
          onRestoreGig={handleRestoreGigDirect}
          onDeleteGig={(gig) => handleTriggerDelete(gig)}
        />
      )}

      {/* 8. Edit Gig Modal */}
      <AdminGigEditModal
        isOpen={Boolean(editingGig)}
        onClose={() => setEditingGig(null)}
        gig={editingGig}
        onSave={handleSaveEditedGig}
      />

      {/* 9. Action Confirmation Modal (Suspend, Delete, Reject, Restore) */}
      <AdminGigActionConfirmModal
        isOpen={actionConfirm.isOpen}
        onClose={() =>
          setActionConfirm({ isOpen: false, gig: null, type: null })
        }
        gig={actionConfirm.gig}
        actionType={actionConfirm.type}
        onConfirm={handleConfirmAction}
      />

      {/* 10. Public Gig Preview Modal */}
      <AdminPublicGigPreviewModal
        isOpen={Boolean(previewGig)}
        onClose={() => setPreviewGig(null)}
        gig={previewGig}
      />
    </div>
  );
}
