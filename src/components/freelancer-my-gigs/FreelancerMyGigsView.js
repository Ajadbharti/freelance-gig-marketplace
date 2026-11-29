"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { PlusCircle, ArrowRight, Sparkles } from "lucide-react";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import GigsStatsCards from "./GigsStatsCards";
import GigsPerformanceOverview from "./GigsPerformanceOverview";
import GigsFilters from "./GigsFilters";
import GigsTable from "./GigsTable";
import GigsPagination from "./GigsPagination";
import GigsEmptyState from "./GigsEmptyState";
import GigPreviewModal from "./GigPreviewModal";
import DeleteGigModal from "./DeleteGigModal";
import { INITIAL_GIGS } from "./gigsData";
import { useToast } from "@/components/ui/ToastProvider";

export default function FreelancerMyGigsView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Gigs State
  const [gigs, setGigs] = useState(INITIAL_GIGS);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch real gigs from API
  useEffect(() => {
    async function loadGigs() {
      try {
        const res = await fetch("/api/gigs/me");
        if (res.ok) {
          const data = await res.json();
          if (data?.gigs && Array.isArray(data.gigs)) {
            const normalized = data.gigs.map((g) => ({
              ...g,
              id: g._id || g.id,
              title: g.title,
              category: g.category || "Web Development",
              status:
                g.status === "pending"
                  ? "Pending Approval"
                  : g.status.charAt(0).toUpperCase() + g.status.slice(1),
              ordersCount: g.ordersCount || 0,
              rating: g.rating || 0,
              reviewsCount: g.reviewsCount || 0,
              startingPrice: g.price || g.startingPrice || 25,
              impressions: g.impressions || 0,
              clicks: g.clicks || 0,
              conversions: g.conversions || 0,
              coverImage: g.image || g.coverImage || "",
            }));
            setGigs(normalized);
          }
        }
      } catch (err) {
        console.error("Error loading freelancer gigs:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadGigs();
  }, []);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedSort, setSelectedSort] = useState("newest");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Modals State
  const [previewGig, setPreviewGig] = useState(null);
  const [deletingGig, setDeletingGig] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Counts by status
  const statusCounts = useMemo(() => {
    const counts = { All: gigs.length };
    gigs.forEach((g) => {
      // Normalize 'Pending Approval' for the 'Pending' tab or match directly
      if (g.status === "Pending Approval") {
        counts["Pending"] = (counts["Pending"] || 0) + 1;
      }
      counts[g.status] = (counts[g.status] || 0) + 1;
    });
    return counts;
  }, [gigs]);

  // Filtered & Sorted Gigs
  const filteredGigs = useMemo(() => {
    return gigs
      .filter((gig) => {
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = gig.title.toLowerCase().includes(q);
          const matchCategory = gig.category.toLowerCase().includes(q);
          const matchDesc = (gig.description || "").toLowerCase().includes(q);
          if (!matchTitle && !matchCategory && !matchDesc) return false;
        }

        // Category filter
        if (selectedCategory !== "All Categories" && gig.category !== selectedCategory) {
          return false;
        }

        // Status filter
        if (selectedStatus !== "All") {
          if (selectedStatus === "Pending") {
            if (gig.status !== "Pending Approval" && gig.status !== "Pending") return false;
          } else if (gig.status !== selectedStatus) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        switch (selectedSort) {
          case "newest":
            return new Date(b.createdAt) - new Date(a.createdAt);
          case "oldest":
            return new Date(a.createdAt) - new Date(b.createdAt);
          case "most_orders":
            return b.orders - a.orders;
          case "highest_rated":
            return b.rating - a.rating;
          case "highest_price":
            return b.startingPrice - a.startingPrice;
          case "lowest_price":
            return a.startingPrice - b.startingPrice;
          default:
            return 0;
        }
      });
  }, [gigs, searchQuery, selectedCategory, selectedStatus, selectedSort]);

  // Pagination calculation
  const totalItems = filteredGigs.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const paginatedGigs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredGigs.slice(start, start + itemsPerPage);
  }, [filteredGigs, currentPage, itemsPerPage]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All Categories" ||
    selectedStatus !== "All" ||
    selectedSort !== "newest";

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("All Categories");
    setSelectedStatus("All");
    setSelectedSort("newest");
    setCurrentPage(1);
    showToast("Filters have been reset.", "info");
  }

  // Handle Duplication
  function handleDuplicateGig(gig) {
    const duplicated = {
      ...gig,
      id: `GIG-${Math.floor(100 + Math.random() * 900)}`,
      title: `${gig.title} (Copy)`,
      status: "Draft",
      orders: 0,
      views: 0,
      clicks: 0,
      rating: 0,
      reviewsCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
      rejectionReason: null,
    };

    setGigs((prev) => [duplicated, ...prev]);
    showToast(`"${gig.title}" duplicated as a new draft!`, "success");
  }

  // Handle Deletion Confirmation
  function confirmDeleteGig(gig) {
    setIsDeleting(true);
    setTimeout(() => {
      setGigs((prev) => prev.filter((g) => g.id !== gig.id));
      setIsDeleting(false);
      setDeletingGig(null);
      showToast(`Gig "${gig.title}" was permanently deleted.`, "success");
    }, 400);
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: my-gigs) */}
      <FreelancerDashboardSidebar
        activeNav="my-gigs"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* My Gigs Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* 2. Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  My Gigs
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200">
                  <Sparkles className="w-3 h-3 text-violet-500" />
                  <span>{gigs.length} Total Services</span>
                </span>
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1">
                Manage your services, track performance, and grow your business.
              </p>
            </div>

            {/* Prominent Create New Gig CTA */}
            <div className="shrink-0">
              <Link
                href="/dashboard/freelancer/gigs/new"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-sans text-xs sm:text-sm font-semibold shadow-md shadow-violet-500/20 active:scale-[0.99] transition cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Create New Gig</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 3. Gig Statistics (4 Summary Cards) */}
          <GigsStatsCards gigs={gigs} />

          {/* 8. Performance Overview Strip */}
          <GigsPerformanceOverview gigs={gigs} />

          {/* 4. Search and Filters */}
          <GigsFilters
            searchQuery={searchQuery}
            onSearchChange={(q) => {
              setSearchQuery(q);
              setCurrentPage(1);
            }}
            selectedCategory={selectedCategory}
            onCategoryChange={(cat) => {
              setSelectedCategory(cat);
              setCurrentPage(1);
            }}
            selectedStatus={selectedStatus}
            onStatusChange={(st) => {
              setSelectedStatus(st);
              setCurrentPage(1);
            }}
            selectedSort={selectedSort}
            onSortChange={(sort) => setSelectedSort(sort)}
            onResetFilters={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
            statusCounts={statusCounts}
          />

          {/* 5, 6, 7. Gig Listing Table or 10. Empty State */}
          {paginatedGigs.length > 0 ? (
            <div className="space-y-4">
              <GigsTable
                gigs={paginatedGigs}
                onPreview={(gig) => setPreviewGig(gig)}
                onDuplicate={handleDuplicateGig}
                onDelete={(gig) => setDeletingGig(gig)}
              />

              {/* 9. Pagination */}
              <GigsPagination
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
            /* 10. Empty State */
            <GigsEmptyState
              isFiltered={hasActiveFilters}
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

      {/* Modals */}
      {previewGig && (
        <GigPreviewModal
          gig={previewGig}
          onClose={() => setPreviewGig(null)}
        />
      )}

      {deletingGig && (
        <DeleteGigModal
          gig={deletingGig}
          isOpen={Boolean(deletingGig)}
          onClose={() => setDeletingGig(null)}
          onConfirm={confirmDeleteGig}
          isDeleting={isDeleting}
        />
      )}
    </div>
  );
}
