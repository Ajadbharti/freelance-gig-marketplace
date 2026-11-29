"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminAnalyticsNotice from "./AdminAnalyticsNotice";
import AdminAnalyticsHeader from "./AdminAnalyticsHeader";
import AdminAnalyticsFilters from "./AdminAnalyticsFilters";
import AdminAnalyticsKeyStats from "./AdminAnalyticsKeyStats";
import AdminRevenueChart from "./AdminRevenueChart";
import AdminOrdersAnalyticsChart from "./AdminOrdersAnalyticsChart";
import AdminUserGrowthChart from "./AdminUserGrowthChart";
import AdminCategoryPerformanceChart from "./AdminCategoryPerformanceChart";
import AdminPaymentDistributionChart from "./AdminPaymentDistributionChart";
import AdminTopPerformers from "./AdminTopPerformers";
import AdminKpiSummaryGrid from "./AdminKpiSummaryGrid";
import AdminExportModal from "./AdminExportModal";
import AdminCustomDateModal from "./AdminCustomDateModal";
import AdminUserProfileModal from "@/components/admin-orders/AdminUserProfileModal";
import { useToast } from "@/components/ui/ToastProvider";
import {
  PERIOD_KEY_STATS,
  ADDITIONAL_KPIS_DATA,
  REVENUE_CHART_SERIES,
  CATEGORY_PERFORMANCE_DATA,
  TOP_FREELANCERS_DATA,
} from "./analyticsData";

export default function AdminReportsAnalyticsView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Date Filters
  const [datePreset, setDatePreset] = useState("30d"); // '7d' | '30d' | '90d' | '1y' | 'all' | 'custom'
  const [customRangeLabel, setCustomRangeLabel] = useState("");
  const [customStartDate, setCustomStartDate] = useState("2026-11-01");
  const [customEndDate, setCustomEndDate] = useState("2026-11-28");

  // Advanced Filters
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Loading & Modals
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [customDateModalOpen, setCustomDateModalOpen] = useState(false);

  // User Inspection Modal
  const [userProfileModal, setUserProfileModal] = useState({
    isOpen: false,
    user: null,
    userType: "freelancer",
  });

  // Calculate Active Filter Count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== "All Categories") count++;
    if (selectedRole !== "all") count++;
    if (selectedStatus !== "all") count++;
    return count;
  }, [selectedCategory, selectedRole, selectedStatus]);

  // Dynamic Key Stats based on active date preset
  const currentStats = useMemo(() => {
    if (datePreset === "custom") {
      return {
        revenue: 96400.0,
        revenueFormatted: "$96,400.00",
        revenueGrowth: "+16.8%",
        revenueTrend: "up",
        orders: 1190,
        ordersFormatted: "1,190",
        ordersGrowth: "+14.2%",
        ordersTrend: "up",
        users: 4920,
        usersFormatted: "4,920",
        usersGrowth: "+19.5%",
        usersTrend: "up",
        conversionRate: 3.88,
        conversionFormatted: "3.88%",
        conversionGrowth: "+0.5%",
        conversionTrend: "up",
        comparisonLabel: customRangeLabel || "for selected range",
      };
    }
    return PERIOD_KEY_STATS[datePreset] || PERIOD_KEY_STATS["30d"];
  }, [datePreset, customRangeLabel]);

  // Handle Refresh
  function handleRefresh() {
    setIsRefreshing(true);
    showToast("Recomputing marketplace telemetry & financial caches...", "info");

    setTimeout(() => {
      setIsRefreshing(false);
      showToast("Reports & analytics updated successfully.", "success");
    }, 600);
  }

  // Handle Reset Filters
  function handleResetFilters() {
    setSelectedCategory("All Categories");
    setSelectedRole("all");
    setSelectedStatus("all");
    showToast("Analytics filters reset to default.", "info");
  }

  // Handle Custom Date Range Apply
  function handleApplyCustomDate(start, end) {
    setCustomStartDate(start);
    setCustomEndDate(end);
    setDatePreset("custom");
    const label = `${start} to ${end}`;
    setCustomRangeLabel(label);
    showToast(`Telemetry filtered to custom range: ${label}`, "success");
  }

  // Handle CSV Download
  function handleDownloadCsv() {
    try {
      const csvContent = [
        "GigMarket Marketplace Analytics & Telemetry Report",
        `Generated: ${new Date().toISOString()}`,
        `Period Scope: ${datePreset === "custom" ? customRangeLabel : datePreset}`,
        `Category Scope: ${selectedCategory}`,
        `User Role Scope: ${selectedRole}`,
        `Order Status Scope: ${selectedStatus}`,
        "",
        "--- KEY METRICS ---",
        "Metric,Value,Growth vs Previous Period",
        `Total Platform Revenue,${currentStats.revenueFormatted},${currentStats.revenueGrowth}`,
        `Total Orders,${currentStats.ordersFormatted},${currentStats.ordersGrowth}`,
        `Registered Users,${currentStats.usersFormatted},${currentStats.usersGrowth}`,
        `Conversion Rate,${currentStats.conversionFormatted},${currentStats.conversionGrowth}`,
        "",
        "--- CATEGORY PERFORMANCE ---",
        "Category,Orders,GMV,Share %,Growth",
        ...CATEGORY_PERFORMANCE_DATA.map(
          (c) => `${c.category},${c.orders},$${c.gmv},${c.share}%,${c.growth}`
        ),
        "",
        "--- TOP PERFORMING FREELANCERS ---",
        "ID,Name,Title,Completed Orders,Rating,Total Earnings,Category",
        ...TOP_FREELANCERS_DATA.map(
          (fl) =>
            `${fl.id},"${fl.name}","${fl.title}",${fl.completedOrders},${fl.rating},${fl.earnings},${fl.category}`
        ),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `gigmarket_analytics_${datePreset}_${Date.now()}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast("CSV analytics report downloaded successfully.", "success");
    } catch (err) {
      showToast("Failed to generate CSV export.", "error");
    }
  }

  // Handle View Freelancer Profile
  function handleViewFreelancer(fl) {
    setUserProfileModal({
      isOpen: true,
      user: {
        id: fl.id,
        name: fl.name,
        email: `${fl.handle.replace("@", "")}@gigmarket.mock`,
        role: "freelancer",
        status: "Active",
        avatar: fl.avatar,
        registeredAt: "Jan 14, 2024",
        ordersCount: fl.completedOrders,
        spentOrEarned: fl.earnings,
        rating: fl.rating,
        verified: true,
        category: fl.category,
      },
      userType: "freelancer",
    });
  }

  return (
    <div className="min-h-screen bg-slate-50/60 font-sans text-slate-800 antialiased flex flex-col">
      {/* Super Admin Top Navigation Header */}
      <SuperAdminHeader
        onOpenSidebar={() => setMobileSidebarOpen(true)}
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
      />

      {/* Main Content Layout with Sidebar */}
      <div className="flex flex-1 pt-16">
        {/* Persistent Admin Sidebar */}
        <SuperAdminSidebar
          activeNav="reports"
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Content View Area */}
        <main className="flex-1 lg:pl-72 w-full max-w-[100vw] overflow-x-hidden p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header Bar */}
          <AdminAnalyticsHeader
            datePreset={datePreset}
            onSelectDatePreset={setDatePreset}
            customRangeLabel={customRangeLabel}
            onOpenCustomDateModal={() => setCustomDateModalOpen(true)}
            onOpenExportModal={() => setExportModalOpen(true)}
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters((prev) => !prev)}
            activeFilterCount={activeFilterCount}
          />

          {/* Sandbox & Simulated Telemetry Disclaimer Notice */}
          <AdminAnalyticsNotice />

          {/* Collapsible Granular Filter Drawer */}
          <AdminAnalyticsFilters
            isOpen={showFilters}
            selectedCategory={selectedCategory}
            onChangeCategory={setSelectedCategory}
            selectedRole={selectedRole}
            onChangeRole={setSelectedRole}
            selectedStatus={selectedStatus}
            onChangeStatus={setSelectedStatus}
            onResetFilters={handleResetFilters}
            activeFilterCount={activeFilterCount}
          />

          {/* Key 4 Summary Statistics Cards */}
          <AdminAnalyticsKeyStats stats={currentStats} />

          {/* 1. Revenue Overview Chart (Prominent Full-Width) */}
          <AdminRevenueChart />

          {/* 2 & 3. Orders Analytics by Status & User Growth (2-Col Grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AdminOrdersAnalyticsChart />
            <AdminUserGrowthChart />
          </div>

          {/* 4 & 5. Category Performance & Payment Distribution (2-Col Grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AdminCategoryPerformanceChart />
            <AdminPaymentDistributionChart />
          </div>

          {/* Top Performance Sections (Leaderboards) */}
          <AdminTopPerformers
            onViewFreelancer={handleViewFreelancer}
          />

          {/* Additional Operational KPIs Grid (6 Health Metric Cards) */}
          <AdminKpiSummaryGrid kpis={ADDITIONAL_KPIS_DATA} />

          {/* Footer Metadata */}
          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 GigMarket Inc. Super Admin Telemetry Suite v3.2</p>
            <p>Data refreshed: Just now • Aggregated from event queue and PostgreSQL replica</p>
          </div>
        </main>
      </div>

      {/* Export Report Modal */}
      <AdminExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        dateRangeLabel={datePreset === "custom" ? customRangeLabel : datePreset.toUpperCase()}
        selectedCategory={selectedCategory}
        selectedRole={selectedRole}
        stats={currentStats}
        kpis={ADDITIONAL_KPIS_DATA}
        onDownloadCsv={handleDownloadCsv}
      />

      {/* Custom Date Range Picker Modal */}
      <AdminCustomDateModal
        isOpen={customDateModalOpen}
        onClose={() => setCustomDateModalOpen(false)}
        onApplyRange={handleApplyCustomDate}
        initialStartDate={customStartDate}
        initialEndDate={customEndDate}
      />

      {/* User Profile Quick Inspection Modal */}
      <AdminUserProfileModal
        isOpen={userProfileModal.isOpen}
        onClose={() =>
          setUserProfileModal({ isOpen: false, user: null, userType: "freelancer" })
        }
        user={userProfileModal.user}
        userType={userProfileModal.userType}
      />
    </div>
  );
}
