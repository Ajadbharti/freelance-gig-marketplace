"use client";

import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronDown, SlidersHorizontal, X, Sparkles, ShieldCheck, ArrowRight, LayoutDashboard, Briefcase } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { useAuth } from "@/context/AuthContext";
import { categories } from "@/data/categories";
import GigCard from "@/components/gigs/GigCard";
import FilterSidebar from "@/components/gigs/FilterSidebar";

export default function GigsExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { gigs } = useMarketplace();
  const { user } = useAuth();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Read URL parameters
  const queryTerm = searchParams.get("q") || "";
  const categoryParam = searchParams.get("category") || "all";

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [deliveryTime, setDeliveryTime] = useState("any");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [selectedTiers, setSelectedTiers] = useState([]);
  const [minRating, setMinRating] = useState("0");
  const [sortMode, setSortMode] = useState("best-match");

  // Keep selectedCategory in sync if URL param changes
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  // Compute category counts based on current gigs
  const categoryCounts = useMemo(() => {
    const counts = {};
    gigs.forEach((g) => {
      counts[g.category] = (counts[g.category] || 0) + 1;
    });
    return counts;
  }, [gigs]);

  // Find category metadata
  const currentCategoryObj = useMemo(() => {
    if (!selectedCategory || selectedCategory === "all") return null;
    return categories.find((c) => c.slug === selectedCategory) || null;
  }, [selectedCategory]);

  const categoryTitle = currentCategoryObj ? currentCategoryObj.name : "All Services";

  // Active criteria chips
  const activeChips = useMemo(() => {
    const chips = [];
    if (selectedCategory && selectedCategory !== "all") {
      chips.push({ id: "cat", label: `Category: ${currentCategoryObj?.name || selectedCategory}` });
    }
    if (deliveryTime && deliveryTime !== "any") {
      chips.push({ id: "del", label: `Delivery: Up to ${deliveryTime} Days` });
    }
    if (minBudget || maxBudget) {
      chips.push({ id: "budget", label: `Budget: ₹${minBudget || "0"} - ₹${maxBudget || "∞"}` });
    }
    if (selectedTiers.length > 0) {
      chips.push({ id: "tiers", label: `Tier: ${selectedTiers.join(", ")}` });
    }
    if (minRating && minRating !== "0") {
      chips.push({ id: "rating", label: `Rating: ${minRating}★ & Up` });
    }
    if (queryTerm) {
      chips.push({ id: "q", label: `Search: "${queryTerm}"` });
    }
    return chips;
  }, [selectedCategory, currentCategoryObj, deliveryTime, minBudget, maxBudget, selectedTiers, minRating, queryTerm]);

  function removeChip(id) {
    if (id === "cat") {
      setSelectedCategory("all");
      router.push("/explore");
    } else if (id === "del") {
      setDeliveryTime("any");
    } else if (id === "budget") {
      setMinBudget("");
      setMaxBudget("");
    } else if (id === "tiers") {
      setSelectedTiers([]);
    } else if (id === "rating") {
      setMinRating("0");
    } else if (id === "q") {
      router.push("/explore");
    }
  }

  function clearAllFilters() {
    setSelectedCategory("all");
    setDeliveryTime("any");
    setMinBudget("");
    setMaxBudget("");
    setSelectedTiers([]);
    setMinRating("0");
    if (queryTerm || categoryParam !== "all") {
      router.push("/explore");
    }
  }

  // Filtered gigs calculation
  const filteredGigs = useMemo(() => {
    let list = [...gigs];

    if (selectedCategory && selectedCategory !== "all") {
      list = list.filter((g) => g.category === selectedCategory);
    }

    if (queryTerm) {
      const q = queryTerm.toLowerCase();
      list = list.filter(
        (g) =>
          g.title?.toLowerCase().includes(q) ||
          g.skills?.some((s) => s.toLowerCase().includes(q)) ||
          g.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (deliveryTime && deliveryTime !== "any") {
      const maxDays = Number(deliveryTime);
      list = list.filter((g) => (g.deliveryDays || 1) <= maxDays);
    }

    if (minBudget) {
      list = list.filter((g) => g.price >= Number(minBudget));
    }
    if (maxBudget) {
      list = list.filter((g) => g.price <= Number(maxBudget));
    }

    if (selectedTiers.length > 0) {
      list = list.filter((g) => {
        const t = (g.tier || "").toLowerCase();
        return selectedTiers.some((selected) => {
          if (selected === "pro") return t.includes("pro");
          if (selected === "top_rated") return t.includes("top rated");
          if (selected === "level2") return t.includes("level 2");
          if (selected === "rising") return t.includes("rising");
          return false;
        });
      });
    }

    if (minRating && minRating !== "0") {
      list = list.filter((g) => (g.rating || 0) >= Number(minRating));
    }

    if (sortMode === "price-low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-high") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortMode === "rating") {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return list;
  }, [gigs, selectedCategory, queryTerm, deliveryTime, minBudget, maxBudget, selectedTiers, minRating, sortMode]);

  const dashboardHref =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "freelancer"
      ? "/freelancer/dashboard"
      : "/client/dashboard";

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      {/* Modern Page Header */}
      <section className="w-full border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500">
            <Link href="/" className="hover:text-violet-600 transition">
              Home
            </Link>
            <span>/</span>
            <Link href="/explore" className="hover:text-violet-600 transition">
              Marketplace
            </Link>
            {currentCategoryObj && (
              <>
                <span>/</span>
                <span className="font-semibold text-slate-900">{currentCategoryObj.name}</span>
              </>
            )}
          </nav>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              {/* Badge */}
              <div className="mb-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-violet-50 text-violet-700 text-xs font-semibold border border-violet-100">
                <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                <span>Verified Service Catalog</span>
              </div>

              {/* Title */}
              <h1 className="font-headline text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {selectedCategory === "all" ? "Explore Marketplace Services" : `${categoryTitle} Services`}
              </h1>

              {/* Subtitle */}
              <p className="mt-1 text-sm text-slate-500 max-w-2xl">
                Browse professional services delivered by verified specialists under secure simulated milestone escrow.
              </p>
            </div>

            {/* Modern Sort Controls */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="text-xs font-semibold text-slate-500">Sort by:</span>
              <div className="relative">
                <select
                  id="sortSelect"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value)}
                  className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3.5 pr-8 text-xs font-semibold text-slate-800 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-500/10 shadow-2xs transition"
                >
                  <option value="best-match">Best Match</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-3 h-3.5 w-3.5 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Criteria Chips Bar */}
      {activeChips.length > 0 && (
        <section className="w-full border-b border-slate-200/80 bg-white py-3">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 mr-1">
                Active filters:
              </span>
              {activeChips.map((chip) => (
                <div
                  key={chip.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50/80 px-2.5 py-1 text-xs font-medium text-violet-800"
                >
                  <span>{chip.label}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${chip.label}`}
                    onClick={() => removeChip(chip.id)}
                    className="flex items-center text-violet-500 hover:text-violet-900 transition cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={clearAllFilters}
                className="ml-2 text-xs font-semibold text-violet-700 hover:text-violet-900 hover:underline cursor-pointer"
              >
                Clear all
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Escrow Protected Checkout</span>
            </div>
          </div>
        </section>
      )}

      {/* Body: Filters Sidebar + Feed Grid */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Mobile filter toggle button */}
        <div className="mb-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-800 shadow-2xs"
          >
            <SlidersHorizontal className="h-4 w-4 text-violet-600" />
            <span>{mobileFilterOpen ? "Hide Filters" : "Show Filters & Sorting"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Filter Sidebar (col-span-3) */}
          <div className={`lg:col-span-3 ${mobileFilterOpen ? "block" : "hidden lg:block"}`}>
            <FilterSidebar
              selectedCategory={selectedCategory}
              setSelectedCategory={(cat) => {
                setSelectedCategory(cat);
                if (cat === "all") {
                  router.push("/explore");
                } else {
                  router.push(`/explore?category=${cat}`);
                }
              }}
              deliveryTime={deliveryTime}
              setDeliveryTime={setDeliveryTime}
              minBudget={minBudget}
              setMinBudget={setMinBudget}
              maxBudget={maxBudget}
              setMaxBudget={setMaxBudget}
              selectedTiers={selectedTiers}
              setSelectedTiers={setSelectedTiers}
              minRating={minRating}
              setMinRating={setMinRating}
              categoryCounts={categoryCounts}
              totalCount={gigs.length}
              onApply={() => setMobileFilterOpen(false)}
              onReset={clearAllFilters}
            />
          </div>

          {/* Right Column: Feed Grid (col-span-9) */}
          <div className="lg:col-span-9 space-y-6">
            {/* Header info row */}
            <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Marketplace Feed</span>
                <span className="text-slate-300">|</span>
                <span className="text-slate-500 font-normal">
                  Showing {filteredGigs.length} {filteredGigs.length === 1 ? "gig" : "gigs"}
                </span>
              </div>

              {user && (
                <Link
                  href={dashboardHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 hover:text-violet-900 transition"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Return to Dashboard</span>
                </Link>
              )}
            </div>

            {/* Empty State vs Gigs Grid */}
            {filteredGigs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200/90 bg-white p-8 sm:p-12 text-center shadow-xs space-y-5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
                  <Briefcase className="h-7 w-7" />
                </div>

                <div className="max-w-md mx-auto space-y-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {activeChips.length > 0
                      ? "No services match your filters"
                      : "No services published yet"}
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {activeChips.length > 0
                      ? "Try clearing some filters or searching with a different term to explore available gigs."
                      : "The marketplace is clean and ready. Freelancers create and submit their custom gigs, which appear here once approved by the administrator."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  {activeChips.length > 0 ? (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer"
                    >
                      Clear All Filters
                    </button>
                  ) : (
                    <>
                      <Link
                        href={user?.role === "freelancer" ? "/freelancer/gigs/new" : "/register?role=freelancer"}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-violet-500/20 transition cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>{user?.role === "freelancer" ? "Create Your First Gig" : "Join as a Freelancer & Publish Gigs"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      {user && (
                        <Link
                          href={dashboardHref}
                          className="px-5 py-2.5 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-semibold transition"
                        >
                          Back to My Dashboard
                        </Link>
                      )}
                    </>
                  )}
                </div>
              </div>
            ) : (
              /* 3-Column Modern Gig Grid */
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredGigs.map((gig) => (
                  <GigCard key={gig.id} gig={gig} />
                ))}
              </div>
            )}

            {/* Escrow Assurance Banner */}
            <div className="flex flex-col sm:flex-row items-center justify-between rounded-2xl bg-gradient-to-br from-violet-50/80 to-indigo-50/60 border border-violet-100 p-6 gap-4 shadow-2xs">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-md shadow-violet-500/20">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Simulated Milestone Escrow Protection
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5 max-w-xl leading-relaxed">
                    Client funds are safeguarded in escrow and released only upon satisfactory review and delivery approval. 100% transparent and safe.
                  </p>
                </div>
              </div>

              {user ? (
                <Link
                  href={dashboardHref}
                  className="shrink-0 px-4 py-2 rounded-xl bg-white border border-violet-200 text-xs font-semibold text-violet-700 hover:bg-violet-50 shadow-2xs transition"
                >
                  View My Dashboard
                </Link>
              ) : (
                <Link
                  href="/register"
                  className="shrink-0 px-4 py-2 rounded-xl bg-violet-600 text-xs font-semibold text-white hover:bg-violet-700 shadow-xs transition"
                >
                  Get Started Free
                </Link>
              )}
            </div>

            {/* Pagination footer (if gigs exist) */}
            {filteredGigs.length > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200/80 pt-6 text-xs text-slate-500">
                <span>
                  Showing {filteredGigs.length} of {filteredGigs.length} services
                </span>
                <div className="flex items-center gap-2 mt-3 sm:mt-0">
                  <button
                    type="button"
                    disabled
                    className="h-8 px-3 rounded-lg border border-slate-200 bg-white text-slate-400 font-semibold cursor-not-allowed opacity-60"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="h-8 w-8 rounded-lg bg-violet-600 text-white font-bold shadow-xs"
                  >
                    1
                  </button>
                  <button
                    type="button"
                    disabled
                    className="h-8 px-3 rounded-lg border border-slate-200 bg-white text-slate-400 font-semibold cursor-not-allowed opacity-60"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
