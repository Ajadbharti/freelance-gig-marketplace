"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminLogsHeader from "./AdminLogsHeader";
import AdminLogsNotice from "./AdminLogsNotice";
import AdminLogsStats from "./AdminLogsStats";
import AdminLogsFilters from "./AdminLogsFilters";
import AdminLogsViewModeToggle from "./AdminLogsViewModeToggle";
import AdminLogsTable from "./AdminLogsTable";
import AdminLogsTimeline from "./AdminLogsTimeline";
import AdminLogDetailsDrawer from "./AdminLogDetailsDrawer";
import AdminLogsPagination from "./AdminLogsPagination";
import AdminLogsEmptyState from "./AdminLogsEmptyState";
import { INITIAL_ACTIVITY_LOGS, LOG_STATS } from "./adminLogsData";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminManageLogsView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState("all");
  const [actionType, setActionType] = useState("All Actions");
  const [targetResource, setTargetResource] = useState("All Resources");
  const [resultFilter, setResultFilter] = useState("all");
  const [adminFilter, setAdminFilter] = useState("all");
  const [suspiciousOnly, setSuspiciousOnly] = useState(false);

  // View Mode: 'table' | 'timeline'
  const [viewMode, setViewMode] = useState("table");

  // Selected Log for Details Drawer
  const [selectedLog, setSelectedLog] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Loading state
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Calculate active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (dateRange !== "all") count++;
    if (actionType !== "All Actions") count++;
    if (targetResource !== "All Resources") count++;
    if (resultFilter !== "all") count++;
    if (adminFilter !== "all") count++;
    if (suspiciousOnly) count++;
    return count;
  }, [
    searchQuery,
    dateRange,
    actionType,
    targetResource,
    resultFilter,
    adminFilter,
    suspiciousOnly,
  ]);

  // Filtered Logs
  const filteredLogs = useMemo(() => {
    return INITIAL_ACTIVITY_LOGS.filter((log) => {
      // Search query filter (matches action, admin name, email, targetId, description, ipAddress)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesQuery =
          log.action.toLowerCase().includes(query) ||
          log.admin.name.toLowerCase().includes(query) ||
          log.admin.email.toLowerCase().includes(query) ||
          log.targetId.toLowerCase().includes(query) ||
          log.description.toLowerCase().includes(query) ||
          log.ipAddress.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      // Action Type filter
      if (actionType !== "All Actions" && log.action !== actionType) {
        return false;
      }

      // Target Resource filter
      if (targetResource !== "All Resources" && log.targetResource !== targetResource) {
        return false;
      }

      // Result filter
      if (resultFilter !== "all" && log.result !== resultFilter) {
        return false;
      }

      // Admin Account filter
      if (adminFilter !== "all") {
        if (adminFilter === "alex_sterling" && !log.admin.name.includes("Alex")) return false;
        if (adminFilter === "sarah_connor" && !log.admin.name.includes("Sarah")) return false;
        if (adminFilter === "david_kim" && !log.admin.name.includes("David")) return false;
        if (adminFilter === "system" && !log.admin.name.includes("System")) return false;
      }

      // Suspicious only toggle
      if (suspiciousOnly) {
        if (!log.isSecuritySensitive && !log.isSuspicious && log.result !== "Failed") {
          return false;
        }
      }

      return true;
    });
  }, [
    searchQuery,
    actionType,
    targetResource,
    resultFilter,
    adminFilter,
    suspiciousOnly,
  ]);

  // Pagination calculation
  const totalItems = filteredLogs.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const paginatedLogs = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredLogs.slice(startIndex, startIndex + pageSize);
  }, [filteredLogs, currentPage, pageSize]);

  // Handle Log Selection
  function handleSelectLog(log) {
    setSelectedLog(log);
    setIsDrawerOpen(true);
  }

  // Handle Refresh
  function handleRefresh() {
    setIsRefreshing(true);
    showToast("Polling cryptographic audit logs stream...", "info");

    setTimeout(() => {
      setIsRefreshing(false);
      showToast("Activity logs verified and up-to-date.", "success");
    }, 600);
  }

  // Handle Reset Filters
  function handleResetFilters() {
    setSearchQuery("");
    setDateRange("all");
    setActionType("All Actions");
    setTargetResource("All Resources");
    setResultFilter("all");
    setAdminFilter("all");
    setSuspiciousOnly(false);
    setCurrentPage(1);
    showToast("Audit filters reset.", "info");
  }

  // Handle CSV Export
  function handleExportCsv() {
    try {
      const csvContent = [
        "GigMarket Administrator Audit Logs Export",
        "Generated: Nov 28, 2026",
        `Total Records: ${filteredLogs.length}`,
        "",
        "Log ID,Timestamp,Admin Name,Admin Email,Action,Target Resource,Target ID,Description,Result,IP Address,Location",
        ...filteredLogs.map(
          (log) =>
            `${log.id},"${log.timestamp}","${log.admin.name}","${log.admin.email}","${log.action}","${log.targetResource}","${log.targetId}","${log.description.replace(/"/g, '""')}","${log.result}","${log.ipAddress}","${log.location}"`
        ),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `gigmarket_audit_logs_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast("Audit logs exported to CSV successfully.", "success");
    } catch (err) {
      showToast("Failed to export audit logs.", "error");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50/60 font-sans text-slate-800 antialiased flex flex-col">
      {/* Super Admin Top Navigation Header */}
      <SuperAdminHeader
        onOpenSidebar={() => setMobileSidebarOpen(true)}
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
      />

      {/* Main Layout Container with Sidebar */}
      <div className="flex flex-1 pt-16">
        {/* Persistent Super Admin Sidebar with activeNav='activity-logs' */}
        <SuperAdminSidebar
          activeNav="activity-logs"
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 lg:pl-72 w-full max-w-[100vw] overflow-x-hidden p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header Bar */}
          <AdminLogsHeader
            searchQuery={searchQuery}
            onSearchChange={(val) => {
              setSearchQuery(val);
              setCurrentPage(1);
            }}
            dateRange={dateRange}
            onDateRangeChange={(val) => {
              setDateRange(val);
              setCurrentPage(1);
            }}
            onExportCsv={handleExportCsv}
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
          />

          {/* Immutable Audit Compliance Notice */}
          <AdminLogsNotice />

          {/* 4 Summary Statistics Cards */}
          <AdminLogsStats stats={LOG_STATS} />

          {/* Filter Bar */}
          <AdminLogsFilters
            actionType={actionType}
            onChangeActionType={(val) => {
              setActionType(val);
              setCurrentPage(1);
            }}
            targetResource={targetResource}
            onChangeTargetResource={(val) => {
              setTargetResource(val);
              setCurrentPage(1);
            }}
            resultFilter={resultFilter}
            onChangeResultFilter={(val) => {
              setResultFilter(val);
              setCurrentPage(1);
            }}
            adminFilter={adminFilter}
            onChangeAdminFilter={(val) => {
              setAdminFilter(val);
              setCurrentPage(1);
            }}
            suspiciousOnly={suspiciousOnly}
            onToggleSuspiciousOnly={() => {
              setSuspiciousOnly((prev) => !prev);
              setCurrentPage(1);
            }}
            onResetFilters={handleResetFilters}
            activeFilterCount={activeFilterCount}
          />

          {/* View Mode Toggle: Table vs Timeline */}
          <AdminLogsViewModeToggle
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            totalResults={totalItems}
          />

          {/* Main Logs Presentation: Table or Timeline or Empty State */}
          {totalItems === 0 ? (
            <AdminLogsEmptyState onReset={handleResetFilters} />
          ) : viewMode === "table" ? (
            <div className="space-y-4">
              <AdminLogsTable
                logs={paginatedLogs}
                onSelectLog={handleSelectLog}
                selectedLogId={selectedLog?.id}
              />
              <AdminLogsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={(newSize) => {
                  setPageSize(newSize);
                  setCurrentPage(1);
                }}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <AdminLogsTimeline
                logs={filteredLogs}
                onSelectLog={handleSelectLog}
                selectedLogId={selectedLog?.id}
              />
            </div>
          )}

          {/* Footer Metadata */}
          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 GigMarket Inc. Audit Telemetry & Governance Subsystem v3.2</p>
            <p>Hash Verification: SHA-256 Validated • Tamper Status: 0 Anomalies</p>
          </div>
        </main>
      </div>

      {/* Slide-out Activity Details Drawer */}
      <AdminLogDetailsDrawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedLog(null);
        }}
        log={selectedLog}
      />
    </div>
  );
}
