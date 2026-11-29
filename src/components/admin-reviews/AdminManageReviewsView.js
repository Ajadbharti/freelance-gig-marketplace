"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminReviewsStats from "./AdminReviewsStats";
import AdminReviewsRatingDistribution from "./AdminReviewsRatingDistribution";
import AdminReviewsTabs from "./AdminReviewsTabs";
import AdminReviewsFilters from "./AdminReviewsFilters";
import AdminReviewsTable from "./AdminReviewsTable";
import AdminReviewsPagination from "./AdminReviewsPagination";
import AdminReviewsEmptyState from "./AdminReviewsEmptyState";
import AdminReviewDetailsDrawer from "./AdminReviewDetailsDrawer";
import AdminReviewModerationModal from "./AdminReviewModerationModal";
import AdminUserProfileModal from "@/components/admin-orders/AdminUserProfileModal";
import {
  INITIAL_REVIEWS_DATA,
  REVIEW_SUMMARY_STATS,
} from "./adminReviewsData";
import { useToast } from "@/components/ui/ToastProvider";
import { Download, Filter, MessageSquare, Star } from "lucide-react";

export default function AdminManageReviewsView() {
  const router = useRouter();
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Reviews State
  const [reviews, setReviews] = useState(INITIAL_REVIEWS_DATA);

  // Filters State
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'Published' | 'Reported' | 'Hidden'
  const [searchQuery, setSearchQuery] = useState("");
  const [starRatingFilter, setStarRatingFilter] = useState("all"); // 'all' | '5' | '4' | '3' | '2' | '1'
  const [reportStatusFilter, setReportStatusFilter] = useState("all"); // 'all' | 'reported' | 'clean'
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateRange, setDateRange] = useState("all");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Drawer State
  const [selectedReview, setSelectedReview] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [moderationModal, setModerationModal] = useState({
    isOpen: false,
    review: null,
    actionType: "hide", // 'hide' | 'restore' | 'resolve' | 'remove'
  });

  const [userProfileModal, setUserProfileModal] = useState({
    isOpen: false,
    user: null,
    userType: "client",
  });

  // Dynamic Statistics
  const stats = useMemo(() => {
    const totalReviews = reviews.length;
    const positiveReviewsCount = reviews.filter((r) => r.rating >= 4).length;
    const reportedReviewsCount = reviews.filter((r) => r.isReported).length;
    const avgScore =
      totalReviews > 0
        ? (
            reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
          ).toFixed(2)
        : "5.0";

    return {
      totalReviews: REVIEW_SUMMARY_STATS.totalReviews,
      averageRating: avgScore,
      positiveReviewsCount: REVIEW_SUMMARY_STATS.positiveReviewsCount,
      reportedReviewsCount: reportedReviewsCount,
      growthPercentage: "+16.2% this quarter",
    };
  }, [reviews]);

  // Tab counts
  const tabCounts = useMemo(() => {
    return {
      all: reviews.length,
      published: reviews.filter((r) => r.status === "Published").length,
      reported: reviews.filter((r) => r.isReported || r.status === "Reported").length,
      hidden: reviews.filter((r) => r.status === "Hidden").length,
    };
  }, [reviews]);

  // Filtered Reviews
  const filteredReviews = useMemo(() => {
    return reviews.filter((rev) => {
      // 1. Tab Status
      if (activeTab === "Published" && rev.status !== "Published") return false;
      if (activeTab === "Reported" && !rev.isReported && rev.status !== "Reported") return false;
      if (activeTab === "Hidden" && rev.status !== "Hidden") return false;

      // 2. Search query
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const matchTitle = rev.title.toLowerCase().includes(q);
        const matchContent = rev.content.toLowerCase().includes(q);
        const matchClient = rev.client.name.toLowerCase().includes(q);
        const matchFreelancer = rev.freelancer.name.toLowerCase().includes(q);
        const matchGig = rev.gig.title.toLowerCase().includes(q);
        const matchOrder = rev.orderId.toLowerCase().includes(q);

        if (!matchTitle && !matchContent && !matchClient && !matchFreelancer && !matchGig && !matchOrder) {
          return false;
        }
      }

      // 3. Star Rating Filter
      if (starRatingFilter !== "all" && rev.rating.toString() !== starRatingFilter) {
        return false;
      }

      // 4. Report Status Filter
      if (reportStatusFilter === "reported" && !rev.isReported) return false;
      if (reportStatusFilter === "clean" && rev.isReported) return false;

      // 5. Category Filter
      if (categoryFilter !== "all" && rev.gig.category !== categoryFilter) {
        return false;
      }

      return true;
    });
  }, [reviews, activeTab, searchQuery, starRatingFilter, reportStatusFilter, categoryFilter]);

  // Paginated Slices
  const totalPages = Math.ceil(filteredReviews.length / pageSize) || 1;
  const paginatedReviews = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredReviews.slice(start, start + pageSize);
  }, [filteredReviews, currentPage, pageSize]);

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
    setStarRatingFilter("all");
    setReportStatusFilter("all");
    setCategoryFilter("all");
    setDateRange("all");
    setGlobalSearch("");
    setCurrentPage(1);
  };

  const handleSelectReview = (review) => {
    setSelectedReview(review);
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

  const handleOpenModerationModal = (review, actionType) => {
    setModerationModal({
      isOpen: true,
      review,
      actionType,
    });
  };

  const handleConfirmModerationAction = (reviewId, actionType, reason) => {
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id === reviewId) {
          let updatedStatus = r.status;
          let updatedIsReported = r.isReported;
          let updatedReportDetails = r.reportDetails;

          if (actionType === "hide") {
            updatedStatus = "Hidden";
          } else if (actionType === "restore") {
            updatedStatus = "Published";
          } else if (actionType === "resolve") {
            updatedIsReported = false;
            if (updatedReportDetails) {
              updatedReportDetails = { ...updatedReportDetails, status: "Resolved" };
            }
          } else if (actionType === "remove") {
            updatedStatus = "Hidden";
            updatedIsReported = false;
          }

          const newHistory = [
            {
              action: `Admin Action: ${actionType.toUpperCase()}`,
              actor: "Super Admin (Sarah Jenkins)",
              timestamp: "Just now",
              notes: reason || `Review updated via admin moderation queue.`,
            },
            ...(r.moderationHistory || []),
          ];

          return {
            ...r,
            status: updatedStatus,
            isReported: updatedIsReported,
            reportDetails: updatedReportDetails,
            moderationHistory: newHistory,
          };
        }
        return r;
      })
    );

    if (selectedReview && selectedReview.id === reviewId) {
      setSelectedReview((prev) => ({
        ...prev,
        status: actionType === "hide" || actionType === "remove" ? "Hidden" : "Published",
        isReported: actionType === "resolve" ? false : prev.isReported,
      }));
    }

    showToast(`Review ${reviewId} moderation action applied (${actionType})`, "success");
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    const headers = [
      "Review ID",
      "Order ID",
      "Client Name",
      "Client Email",
      "Freelancer Name",
      "Gig Title",
      "Gig Category",
      "Rating",
      "Review Headline",
      "Review Content",
      "Submitted Date",
      "Status",
      "Is Reported",
      "Report Category",
    ];

    const rows = filteredReviews.map((r) => [
      r.id,
      r.orderId,
      `"${r.client.name.replace(/"/g, '""')}"`,
      r.client.email,
      `"${r.freelancer.name.replace(/"/g, '""')}"`,
      `"${r.gig.title.replace(/"/g, '""')}"`,
      r.gig.category,
      r.rating,
      `"${r.title.replace(/"/g, '""')}"`,
      `"${r.content.replace(/"/g, '""')}"`,
      r.date,
      r.status,
      r.isReported ? "Yes" : "No",
      r.reportDetails?.reasonCategory || "None",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `gigmarket-reviews-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("Marketplace reviews exported to CSV", "success");
  };

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Super Admin Sidebar (active: reviews) */}
      <SuperAdminSidebar
        activeNav="reviews"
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
                  Reviews Management
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-800 text-xs font-bold border border-violet-200 shadow-2xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>Feedback Moderation</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                Monitor client feedback, review quality, and reported reviews across the marketplace.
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
                <span>Export Reviews</span>
              </button>
            </div>
          </div>

          {/* 3. Statistics Cards */}
          <AdminReviewsStats stats={stats} />

          {/* 4. Rating Distribution Section */}
          <AdminReviewsRatingDistribution
            selectedRating={starRatingFilter}
            onSelectRating={(star) => {
              setStarRatingFilter(star);
              setCurrentPage(1);
            }}
          />

          {/* 5. Review Tabs */}
          <AdminReviewsTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            counts={tabCounts}
          />

          {/* 6. Search & Filters Toolbar */}
          <AdminReviewsFilters
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            starRatingFilter={starRatingFilter}
            onStarRatingFilterChange={(val) => {
              setStarRatingFilter(val);
              setCurrentPage(1);
            }}
            reportStatusFilter={reportStatusFilter}
            onReportStatusFilterChange={(val) => {
              setReportStatusFilter(val);
              setCurrentPage(1);
            }}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={(val) => {
              setCategoryFilter(val);
              setCurrentPage(1);
            }}
            dateRange={dateRange}
            onDateRangeChange={(val) => {
              setDateRange(val);
              setCurrentPage(1);
            }}
            isFiltersOpen={isFiltersOpen}
            onToggleFilters={() => setIsFiltersOpen((prev) => !prev)}
            onResetFilters={handleResetFilters}
            onExportCSV={handleExportCSV}
            totalResults={filteredReviews.length}
          />

          {/* 7. Reviews Management Table or Empty State */}
          {filteredReviews.length === 0 ? (
            <AdminReviewsEmptyState
              searchQuery={searchQuery}
              activeTab={activeTab}
              hasFilters={
                starRatingFilter !== "all" ||
                reportStatusFilter !== "all" ||
                categoryFilter !== "all" ||
                dateRange !== "all"
              }
              onResetFilters={handleResetFilters}
            />
          ) : (
            <AdminReviewsTable
              reviews={paginatedReviews}
              onSelectReview={handleSelectReview}
              onViewRelatedOrder={handleViewRelatedOrder}
              onViewClientProfile={handleViewClientProfile}
              onViewFreelancerProfile={handleViewFreelancerProfile}
              onOpenModerationModal={handleOpenModerationModal}
            />
          )}

          {/* 8. Pagination */}
          {filteredReviews.length > 0 && (
            <AdminReviewsPagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={filteredReviews.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={(newSize) => {
                setPageSize(newSize);
                setCurrentPage(1);
              }}
            />
          )}
        </main>
      </div>

      {/* Side Panel Drawer: Review Details & Moderation */}
      <AdminReviewDetailsDrawer
        review={selectedReview}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedReview(null);
        }}
        onViewRelatedOrder={handleViewRelatedOrder}
        onViewClientProfile={handleViewClientProfile}
        onViewFreelancerProfile={handleViewFreelancerProfile}
        onOpenModerationModal={handleOpenModerationModal}
      />

      {/* Modal: Moderation Action Confirmation */}
      <AdminReviewModerationModal
        isOpen={moderationModal.isOpen}
        review={moderationModal.review}
        actionType={moderationModal.actionType}
        onClose={() =>
          setModerationModal({ isOpen: false, review: null, actionType: "hide" })
        }
        onConfirmAction={handleConfirmModerationAction}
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
