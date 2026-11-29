"use client";

import { useState, useMemo } from "react";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import FreelancerReviewsHeader from "./FreelancerReviewsHeader";
import FreelancerRatingSummary from "./FreelancerRatingSummary";
import FreelancerReviewStatsCards from "./FreelancerReviewStatsCards";
import FreelancerReviewPerformance from "./FreelancerReviewPerformance";
import FreelancerReviewFilters from "./FreelancerReviewFilters";
import FreelancerReviewCard from "./FreelancerReviewCard";
import FreelancerReviewsEmptyState from "./FreelancerReviewsEmptyState";
import FreelancerReviewsPagination from "./FreelancerReviewsPagination";
import {
  FREELANCER_REVIEWS_STATS,
  INITIAL_FREELANCER_REVIEWS,
} from "./freelancerReviewsData";

const ITEMS_PER_PAGE = 5;

export default function FreelancerReviewsView() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Reviews Data State
  const [reviews, setReviews] = useState(INITIAL_FREELANCER_REVIEWS);
  const [stats, setStats] = useState(FREELANCER_REVIEWS_STATS);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [starFilter, setStarFilter] = useState(null); // null | 5 | 4 | 3 | 2 | 1
  const [gigFilter, setGigFilter] = useState("All Gigs");
  const [sortBy, setSortBy] = useState("newest"); // 'newest' | 'oldest' | 'highest' | 'lowest'
  const [needsReplyOnly, setNeedsReplyOnly] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);

  // Save / Update reply to a review
  function handleSaveResponse(reviewId, responseText) {
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id === reviewId) {
          return {
            ...r,
            response: {
              text: responseText,
              date: "Today",
              canEdit: true,
            },
          };
        }
        return r;
      })
    );
  }

  // Filter & Sort Logic
  const filteredReviews = useMemo(() => {
    let result = [...reviews];

    // 1. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (r) =>
          r.client.name.toLowerCase().includes(q) ||
          r.client.company.toLowerCase().includes(q) ||
          r.gigTitle.toLowerCase().includes(q) ||
          r.orderId.toLowerCase().includes(q) ||
          r.comment.toLowerCase().includes(q) ||
          (r.response?.text && r.response.text.toLowerCase().includes(q))
      );
    }

    // 2. Star Rating Filter
    if (starFilter !== null) {
      result = result.filter((r) => r.rating === starFilter);
    }

    // 3. Gig Filter
    if (gigFilter !== "All Gigs") {
      result = result.filter((r) => r.gigTitle === gigFilter);
    }

    // 4. Needs Reply Only
    if (needsReplyOnly) {
      result = result.filter((r) => !r.response);
    }

    // 5. Sorting
    result.sort((a, b) => {
      if (sortBy === "highest") {
        return b.rating - a.rating;
      }
      if (sortBy === "lowest") {
        return a.rating - b.rating;
      }
      if (sortBy === "oldest") {
        return a.id.localeCompare(b.id);
      }
      // 'newest' by default
      return b.id.localeCompare(a.id);
    });

    return result;
  }, [reviews, searchQuery, starFilter, gigFilter, needsReplyOnly, sortBy]);

  // Reset all filters
  function handleResetFilters() {
    setSearchQuery("");
    setStarFilter(null);
    setGigFilter("All Gigs");
    setSortBy("newest");
    setNeedsReplyOnly(false);
    setCurrentPage(1);
  }

  // Paginated Slices
  const totalItems = filteredReviews.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const paginatedReviews = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredReviews.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredReviews, currentPage]);

  const isFiltered =
    Boolean(searchQuery) ||
    starFilter !== null ||
    gigFilter !== "All Gigs" ||
    needsReplyOnly ||
    sortBy !== "newest";

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: reviews) */}
      <FreelancerDashboardSidebar
        activeNav="reviews"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Page Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-7">
          {/* 2. Page Header */}
          <FreelancerReviewsHeader
            totalReviews={stats.totalReviews}
            averageRating={stats.averageRating}
          />

          {/* 4. Review Statistics Cards */}
          <FreelancerReviewStatsCards stats={stats} />

          {/* 3. Rating Summary Card */}
          <FreelancerRatingSummary
            stats={stats}
            selectedStarFilter={starFilter}
            onSelectStarFilter={(star) => {
              setStarFilter(star);
              setCurrentPage(1);
            }}
          />

          {/* 8. Review Performance & Trends Analytics */}
          <FreelancerReviewPerformance stats={stats} />

          {/* 5. Review Filters */}
          <FreelancerReviewFilters
            searchQuery={searchQuery}
            onSearchChange={(q) => {
              setSearchQuery(q);
              setCurrentPage(1);
            }}
            starFilter={starFilter}
            onStarFilterChange={(s) => {
              setStarFilter(s);
              setCurrentPage(1);
            }}
            gigFilter={gigFilter}
            onGigFilterChange={(g) => {
              setGigFilter(g);
              setCurrentPage(1);
            }}
            sortBy={sortBy}
            onSortChange={(sort) => {
              setSortBy(sort);
              setCurrentPage(1);
            }}
            needsReplyOnly={needsReplyOnly}
            onToggleNeedsReply={() => {
              setNeedsReplyOnly((prev) => !prev);
              setCurrentPage(1);
            }}
            onResetFilters={handleResetFilters}
            totalResults={totalItems}
          />

          {/* 6 & 7. Client Review Cards Listing OR Empty State */}
          <div className="space-y-4">
            {paginatedReviews.length === 0 ? (
              <FreelancerReviewsEmptyState
                isFiltered={isFiltered}
                onResetFilters={handleResetFilters}
              />
            ) : (
              paginatedReviews.map((review) => (
                <FreelancerReviewCard
                  key={review.id}
                  review={review}
                  onSaveResponse={handleSaveResponse}
                />
              ))
            )}
          </div>

          {/* 10. Pagination */}
          <FreelancerReviewsPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 350, behavior: "smooth" });
            }}
            totalItems={totalItems}
            pageSize={ITEMS_PER_PAGE}
          />
        </main>
      </div>
    </div>
  );
}
