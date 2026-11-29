"use client";

import { useState } from "react";
import SuperAdminSidebar from "./SuperAdminSidebar";
import SuperAdminHeader from "./SuperAdminHeader";
import AdminWelcomeBanner from "./AdminWelcomeBanner";
import AdminPlatformStats from "./AdminPlatformStats";
import AdminMarketplaceAnalytics from "./AdminMarketplaceAnalytics";
import AdminGigApprovalOverview from "./AdminGigApprovalOverview";
import AdminRecentOrdersTable from "./AdminRecentOrdersTable";
import AdminRecentUsersTable from "./AdminRecentUsersTable";
import AdminActivityFeed from "./AdminActivityFeed";
import AdminQuickActions from "./AdminQuickActions";
import AdminSystemOverview from "./AdminSystemOverview";
import AdminGigPreviewModal from "./AdminGigPreviewModal";
import AdminOrderInspectionModal from "./AdminOrderInspectionModal";
import AdminUserInspectionModal from "./AdminUserInspectionModal";
import {
  INITIAL_ACTIVITY_FEED,
  INITIAL_PENDING_GIGS,
  INITIAL_RECENT_ORDERS,
  INITIAL_RECENT_USERS,
  PLATFORM_STATS,
  SYSTEM_OVERVIEW,
} from "./adminOverviewData";
import { useToast } from "@/components/ui/ToastProvider";

export default function SuperAdminDashboardView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("overview");
  const [globalSearch, setGlobalSearch] = useState("");

  // Dynamic state for interactive approval queue
  const [pendingGigs, setPendingGigs] = useState(INITIAL_PENDING_GIGS);
  const [recentOrders, setRecentOrders] = useState(INITIAL_RECENT_ORDERS);
  const [recentUsers, setRecentUsers] = useState(INITIAL_RECENT_USERS);
  const [activities, setActivities] = useState(INITIAL_ACTIVITY_FEED);

  // Inspection Modals State
  const [previewGig, setPreviewGig] = useState(null);
  const [inspectOrder, setInspectOrder] = useState(null);
  const [inspectUser, setInspectUser] = useState(null);

  // Approve Gig Handler
  function handleApproveGig(gigId, title) {
    setPendingGigs((prev) => prev.filter((g) => g.id !== gigId));
    // Add to activity feed
    const newAct = {
      id: `act-${Date.now()}`,
      type: "approval",
      title: "Gig Approved by Super Admin",
      description: `Gig '${title}' approved and published to the marketplace.`,
      timestamp: "Just now",
    };
    setActivities((prev) => [newAct, ...prev]);
    showToast(`Approved & Published: ${title}`, "success");
  }

  // Reject Gig Handler
  function handleRejectGig(gigId, title) {
    setPendingGigs((prev) => prev.filter((g) => g.id !== gigId));
    const newAct = {
      id: `act-${Date.now()}`,
      type: "suspension",
      title: "Gig Rejected by Super Admin",
      description: `Gig '${title}' rejected for quality compliance review.`,
      timestamp: "Just now",
    };
    setActivities((prev) => [newAct, ...prev]);
    showToast(`Rejected: ${title}`, "info");
  }

  // Quick Action navigation / feedback
  function handleQuickAction(actionId) {
    showToast(`Navigating to ${actionId} console...`, "info");
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Fixed Left Sidebar */}
      <SuperAdminSidebar
        activeNav={activeNav}
        onNavClick={(id) => {
          setActiveNav(id);
          if (id !== "overview") {
            showToast(`Loaded ${id} management module`, "info");
          }
        }}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <SuperAdminHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
          searchQuery={globalSearch}
          onSearch={setGlobalSearch}
        />

        {/* Dashboard Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-7">
          {/* 3. Welcome Section */}
          <AdminWelcomeBanner />

          {/* 4. Platform Statistics (6 summary cards) */}
          <AdminPlatformStats stats={PLATFORM_STATS} />

          {/* 10. Quick Actions Shortcuts */}
          <AdminQuickActions onActionClick={handleQuickAction} />

          {/* 5. Marketplace Analytics Section */}
          <AdminMarketplaceAnalytics />

          {/* 6. Gig Approval Overview */}
          <AdminGigApprovalOverview
            pendingGigs={pendingGigs}
            onApproveGig={handleApproveGig}
            onRejectGig={handleRejectGig}
            onViewGig={(gig) => setPreviewGig(gig)}
          />

          {/* 11. System Health & Status Overview */}
          <AdminSystemOverview system={SYSTEM_OVERVIEW} />

          {/* 7 & 9. Recent Orders Table & Activity Feed Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">
            <div className="xl:col-span-8">
              <AdminRecentOrdersTable
                orders={recentOrders}
                onViewOrder={(ord) => setInspectOrder(ord)}
              />
            </div>
            <div className="xl:col-span-4">
              <AdminActivityFeed activities={activities} />
            </div>
          </div>

          {/* 8. Recent User Registrations Table */}
          <AdminRecentUsersTable
            users={recentUsers}
            onViewUser={(u) => setInspectUser(u)}
          />
        </main>
      </div>

      {/* Inspection Modals */}
      <AdminGigPreviewModal
        isOpen={Boolean(previewGig)}
        onClose={() => setPreviewGig(null)}
        gig={previewGig}
        onApprove={handleApproveGig}
        onReject={handleRejectGig}
      />

      <AdminOrderInspectionModal
        isOpen={Boolean(inspectOrder)}
        onClose={() => setInspectOrder(null)}
        order={inspectOrder}
      />

      <AdminUserInspectionModal
        isOpen={Boolean(inspectUser)}
        onClose={() => setInspectUser(null)}
        user={inspectUser}
      />
    </div>
  );
}
