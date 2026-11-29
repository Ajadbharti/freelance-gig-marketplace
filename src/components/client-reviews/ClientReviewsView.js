"use client";

import { useState, useMemo } from "react";
import ClientDashboardSidebar from "@/components/client-dashboard/ClientDashboardSidebar";
import ClientDashboardHeader from "@/components/client-dashboard/ClientDashboardHeader";
import ReviewsHeader from "./ReviewsHeader";
import ReviewStatsCards from "./ReviewStatsCards";
import ReviewFilters from "./ReviewFilters";
import PublishedReviewCard from "./PublishedReviewCard";
import PendingReviewCard from "./PendingReviewCard";
import WriteReviewModal from "./WriteReviewModal";
import ReviewsEmptyState from "./ReviewsEmptyState";
import { INITIAL_PUBLISHED_REVIEWS, INITIAL_PENDING_REVIEWS } from "./reviewsData";
import { useToast } from "@/components/ui/ToastProvider";

export default function ClientReviewsView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Reviews Data State
  const [publishedReviews, setPublishedReviews] = useState(INITIAL_PUBLISHED_REVIEWS);
  const [pendingReviews, setPendingReviews] = useState(INITIAL_PENDING_REVIEWS);

  // Write / Edit Review Modal
  const [modalData, setModalData] = useState(null);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusTab, setStatusTab] = useState("all"); // 'all' | 'published' | 'pending'
  const [ratingFilter, setRatingFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Summary Metrics
  const averageRating = useMemo(() => {
    if (publishedReviews.length === 0) return 5.0;
    const sum = publishedReviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / publishedReviews.length;
  }, [publishedReviews]);

  // Handle Review Submission (Create or Edit)
  function handleSaveReview(reviewPayload, isEditing, targetId) {
    if (isEditing) {
      setPublishedReviews((prev) =>
        prev.map((r) => (r.id === targetId ? reviewPayload : r))
      );
      showToast("Review successfully updated!", "success");
    } else {
      // Add to published
      setPublishedReviews((prev) => [reviewPayload, ...prev]);
      // Remove from pending
      setPendingReviews((prev) => prev.filter((p) => p.orderId !== reviewPayload.orderId));
      showToast("Thank you! Your verified review has been published.", "success");
    }
  }

  // Filtered Published Reviews
  const filteredPublished = useMemo(() => {
    if (statusTab === "pending") return [];

    let result = [...publishedReviews];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (r) =>
          r.gigTitle.toLowerCase().includes(q) ||
          r.freelancer.name.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q)
      );
    }

    // Rating filter
    if (ratingFilter !== "all") {
      const targetRating = Number(ratingFilter);
      result = result.filter((r) => r.rating === targetRating);
    }

    // Sort order
    if (sortBy === "oldest") {
      result.reverse();
    }

    return result;
  }, [publishedReviews, statusTab, searchQuery, ratingFilter, sortBy]);

  // Filtered Pending Reviews
  const filteredPending = useMemo(() => {
    if (statusTab === "published" || ratingFilter !== "all") return [];

    let result = [...pendingReviews];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.gigTitle.toLowerCase().includes(q) ||
          p.freelancer.name.toLowerCase().includes(q)
      );
    }

    return result;
  }, [pendingReviews, statusTab, searchQuery, ratingFilter]);

  const totalResults = filteredPublished.length + filteredPending.length;

  function handleResetFilters() {
    setSearchQuery("");
    setStatusTab("all");
    setRatingFilter("all");
    setSortBy("newest");
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      
      {/* 1. Left Sidebar Navigation (active: reviews) */}
      <ClientDashboardSidebar
        activeNav="reviews"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        
        {/* Top Header */}
        <ClientDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Reviews Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          
          {/* 2. Page Header */}
          <ReviewsHeader
            totalReviews={publishedReviews.length}
            pendingCount={pendingReviews.length}
          />

          {/* 3. Review Statistics Summary Cards */}
          <ReviewStatsCards
            totalReviews={publishedReviews.length}
            averageRating={averageRating}
            pendingCount={pendingReviews.length}
          />

          {/* 4. Review Filters */}
          <ReviewFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusTab={statusTab}
            onStatusTabChange={setStatusTab}
            ratingFilter={ratingFilter}
            onRatingChange={setRatingFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
            publishedCount={publishedReviews.length}
            pendingCount={pendingReviews.length}
            totalResults={totalResults}
          />

          {/* 5. Pending Reviews Section (if any & matches filter) */}
          {filteredPending.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
                    Awaiting Your Feedback
                  </h3>
                  <span className="h-5 min-w-[20px] px-1.5 rounded-full bg-amber-500 text-white text-[11px] font-mono font-bold flex items-center justify-center">
                    {filteredPending.length}
                  </span>
                </div>
                <p className="text-xs text-slate-500 hidden sm:block">
                  Rate completed milestones to help freelancers build reputation
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPending.map((item) => (
                  <PendingReviewCard
                    key={item.id}
                    item={item}
                    onLeaveReview={(itemData) => setModalData(itemData)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* 6. Published Reviews Section */}
          {filteredPublished.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
                Published Reviews ({filteredPublished.length})
              </h3>

              <div className="space-y-4">
                {filteredPublished.map((review) => (
                  <PublishedReviewCard
                    key={review.id}
                    review={review}
                    onEdit={(rev) => setModalData(rev)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* 8. Empty State (when zero results match) */}
          {totalResults === 0 && (
            <ReviewsEmptyState
              isFiltered={
                searchQuery.trim() !== "" ||
                statusTab !== "all" ||
                ratingFilter !== "all" ||
                sortBy !== "newest"
              }
              onResetFilters={handleResetFilters}
            />
          )}

        </main>

        {/* Dashboard Footer */}
        <footer className="py-6 px-8 border-t border-slate-200/80 bg-white/70 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 GigMarket Inc. Verified bilateral milestone reviews and escrow audit trails.</span>
          <div className="flex items-center gap-4">
            <span>Verified Orders Only</span>
            <span>·</span>
            <span>Transparent Feedback</span>
            <span>·</span>
            <span>Escrow Guaranteed</span>
          </div>
        </footer>

      </div>

      {/* 7. Write / Edit Review Modal */}
      {modalData && (
        <WriteReviewModal
          initialData={modalData}
          onClose={() => setModalData(null)}
          onSubmit={handleSaveReview}
        />
      )}

    </div>
  );
}
