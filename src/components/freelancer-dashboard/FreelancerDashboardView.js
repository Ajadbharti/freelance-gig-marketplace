"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import FreelancerDashboardSidebar from "./FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "./FreelancerDashboardHeader";
import FreelancerWelcomeBanner from "./FreelancerWelcomeBanner";
import FreelancerStatsCards from "./FreelancerStatsCards";
import FreelancerEarningsOverview from "./FreelancerEarningsOverview";
import FreelancerRecentOrders from "./FreelancerRecentOrders";
import FreelancerActiveGigs from "./FreelancerActiveGigs";
import FreelancerRecentMessages from "./FreelancerRecentMessages";
import FreelancerRecentReviews from "./FreelancerRecentReviews";
import {
  FREELANCER_PROFILE,
  FREELANCER_STATS,
  EARNINGS_METRICS,
  FREELANCER_RECENT_ORDERS,
  FREELANCER_ACTIVE_GIGS,
  FREELANCER_RECENT_MESSAGES,
  FREELANCER_RECENT_REVIEWS,
} from "./freelancerData";

export default function FreelancerDashboardView() {
  const { user } = useAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [gigs, setGigs] = useState(FREELANCER_ACTIVE_GIGS);

  // Load real gigs from API
  useEffect(() => {
    async function loadGigs() {
      try {
        const res = await fetch("/api/gigs/me");
        if (res.ok) {
          const data = await res.json();
          if (data?.gigs && Array.isArray(data.gigs)) {
            setGigs(data.gigs);
          }
        }
      } catch (err) {
        console.error("Failed to load freelancer dashboard gigs:", err);
      }
    }
    loadGigs();
  }, []);

  // Compute live statistics
  const dynamicStats = FREELANCER_STATS.map((st) => {
    if (st.id === "total-gigs") {
      return { ...st, value: String(gigs.length), comparison: `${gigs.length} services` };
    }
    if (st.id === "active-gigs") {
      const activeCount = gigs.filter((g) => g.status === "approved" || g.status === "published").length;
      return { ...st, value: String(activeCount), comparison: activeCount > 0 ? `${activeCount} published` : "Awaiting approval" };
    }
    return st;
  });

  const firstName = user?.name ? user.name.trim().split(" ")[0] : "Specialist";

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      
      {/* 1. Left Sidebar Navigation (active: overview) */}
      <FreelancerDashboardSidebar
        activeNav="overview"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Dashboard Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          
          {/* 3. Welcome Section */}
          <FreelancerWelcomeBanner
            name={firstName}
            badge={user?.isVerified ? "Verified Specialist" : "Independent Specialist"}
          />

          {/* 4. Statistics Cards (6 Cards) */}
          <FreelancerStatsCards stats={dynamicStats} />

          {/* Two-Column Responsive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Main Stream (8 Cols on Desktop) */}
            <div className="lg:col-span-8 space-y-6 min-w-0">
              
              {/* 5. Earnings Overview with Interactive Chart */}
              <div id="earnings">
                <FreelancerEarningsOverview earnings={EARNINGS_METRICS} />
              </div>

              {/* 6. Recent Client Orders */}
              <div id="orders">
                <FreelancerRecentOrders orders={FREELANCER_RECENT_ORDERS} />
              </div>

              {/* 7. My Active Gigs */}
              <div id="my-gigs">
                <FreelancerActiveGigs gigs={gigs} />
              </div>

            </div>

            {/* Right Feed Stream (4 Cols on Desktop) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* 8. Recent Client Messages */}
              <FreelancerRecentMessages messages={FREELANCER_RECENT_MESSAGES} />

              {/* 9. Recent Client Reviews */}
              <div id="reviews">
                <FreelancerRecentReviews reviews={FREELANCER_RECENT_REVIEWS} />
              </div>

            </div>

          </div>

        </main>

        {/* Dashboard Footer */}
        <footer className="py-6 px-8 border-t border-slate-200/80 bg-white/70 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 GigMarket Inc. Freelancer Specialist Portal &amp; Smart Escrow Ledger.</span>
          <div className="flex items-center gap-4">
            <span>Guaranteed Milestones</span>
            <span>·</span>
            <span>Instant Payout Withdrawals</span>
            <span>·</span>
            <span>Verified Client Network</span>
          </div>
        </footer>

      </div>

    </div>
  );
}
