"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminClientsStats from "./AdminClientsStats";
import AdminClientsFilters from "./AdminClientsFilters";
import AdminClientsTable from "./AdminClientsTable";
import AdminClientsEmptyState from "./AdminClientsEmptyState";
import AdminClientsPagination from "./AdminClientsPagination";
import AdminClientDetailsSidePanel from "./AdminClientDetailsSidePanel";
import AdminClientEditModal from "./AdminClientEditModal";
import AdminClientActionConfirmModal from "./AdminClientActionConfirmModal";
import AdminClientReadOnlyDashboardModal from "./AdminClientReadOnlyDashboardModal";
import AdminClientOrderHistoryModal from "./AdminClientOrderHistoryModal";
import {
  CLIENT_STATS,
  INITIAL_CLIENTS_DATA,
} from "./adminClientsData";
import { useToast } from "@/components/ui/ToastProvider";
import { Download, Filter, Sparkles, UserCheck, Users } from "lucide-react";

export default function AdminManageClientsView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Clients Data State
  const [clients, setClients] = useState(INITIAL_CLIENTS_DATA);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'Active' | 'Suspended' | 'Blocked'
  const [dateFilter, setDateFilter] = useState("all"); // 'all' | '7days' | '30days' | 'thisYear'
  const [ordersFilter, setOrdersFilter] = useState("all"); // 'all' | '1-5' | '6-20' | '20+'
  const [spendingFilter, setSpendingFilter] = useState("all"); // 'all' | 'under1k' | '1k-10k' | '10k+'
  const [sortBy, setSortBy] = useState("newest"); // 'newest' | 'oldest' | 'spending' | 'orders' | 'name'

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Panels State
  const [selectedClient, setSelectedClient] = useState(null);
  const [editingClient, setEditingClient] = useState(null);
  const [actionConfirm, setActionConfirm] = useState({
    isOpen: false,
    client: null,
    type: null, // 'suspend' | 'reactivate' | 'block' | 'unblock'
  });
  const [dashboardInspectClient, setDashboardInspectClient] = useState(null);
  const [orderHistoryClient, setOrderHistoryClient] = useState(null);

  // Combined search query
  const activeSearch = searchQuery || globalSearch;

  // Filter & Sort Logic
  const filteredClients = useMemo(() => {
    let result = [...clients];

    // 1. Search Query
    if (activeSearch.trim()) {
      const q = activeSearch.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.company.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q) ||
          (c.location && c.location.toLowerCase().includes(q))
      );
    }

    // 2. Status Filter
    if (statusFilter !== "all") {
      result = result.filter((c) => c.accountStatus === statusFilter);
    }

    // 3. Registration Date Filter
    if (dateFilter === "7days") {
      result = result.filter(
        (c) => c.joinedDate.includes("Nov 2026") || c.lastActive.includes("ago")
      );
    } else if (dateFilter === "30days") {
      result = result.filter(
        (c) =>
          c.joinedDate.includes("Nov 2026") ||
          c.joinedDate.includes("Oct 2026") ||
          c.lastActive.includes("ago")
      );
    } else if (dateFilter === "thisYear") {
      result = result.filter((c) => c.joinedDate.includes("2024") || c.joinedDate.includes("2026"));
    }

    // 4. Total Orders Filter
    if (ordersFilter === "1-5") {
      result = result.filter((c) => c.totalOrders >= 1 && c.totalOrders <= 5);
    } else if (ordersFilter === "6-20") {
      result = result.filter((c) => c.totalOrders >= 6 && c.totalOrders <= 20);
    } else if (ordersFilter === "20+") {
      result = result.filter((c) => c.totalOrders > 20);
    }

    // 5. Spending Range Filter
    if (spendingFilter === "under1k") {
      result = result.filter((c) => c.spending.total < 1000);
    } else if (spendingFilter === "1k-10k") {
      result = result.filter((c) => c.spending.total >= 1000 && c.spending.total <= 10000);
    } else if (spendingFilter === "10k+") {
      result = result.filter((c) => c.spending.total > 10000);
    }

    // 6. Sorting
    result.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "spending") {
        return b.spending.total - a.spending.total;
      }
      if (sortBy === "orders") {
        return b.totalOrders - a.totalOrders;
      }
      if (sortBy === "oldest") {
        return a.id.localeCompare(b.id);
      }
      // 'newest' default
      return b.id.localeCompare(a.id);
    });

    return result;
  }, [
    clients,
    activeSearch,
    statusFilter,
    dateFilter,
    ordersFilter,
    spendingFilter,
    sortBy,
  ]);

  // Reset all filters
  function handleResetFilters() {
    setSearchQuery("");
    setGlobalSearch("");
    setStatusFilter("all");
    setDateFilter("all");
    setOrdersFilter("all");
    setSpendingFilter("all");
    setSortBy("newest");
    setCurrentPage(1);
    showToast("Filters reset to default view", "info");
  }

  // Export CSV
  function handleExportCSV() {
    try {
      const headers = [
        "Client ID",
        "Name",
        "Company",
        "Email",
        "Phone",
        "Location",
        "Account Status",
        "Total Orders",
        "Active Orders",
        "Completed Orders",
        "Total Spending",
        "In Escrow",
        "Joined Date",
      ];

      const rows = filteredClients.map((c) => [
        c.id,
        `"${c.name.replace(/"/g, '""')}"`,
        `"${c.company.replace(/"/g, '""')}"`,
        c.email,
        c.phone,
        `"${c.location || ""}"`,
        c.accountStatus,
        c.totalOrders,
        c.activeOrders,
        c.completedOrders,
        c.spending.total,
        c.spending.inEscrow,
        c.joinedDate,
      ]);

      const csvContent =
        "data:text/csv;charset=utf-8," +
        [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute(
        "download",
        `GigMarket_Clients_${new Date().toISOString().slice(0, 10)}.csv`
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast(`Exported ${filteredClients.length} clients to CSV`, "success");
    } catch {
      showToast("Failed to generate CSV export", "error");
    }
  }

  // Save edited client
  function handleSaveEditedClient(updated) {
    setClients((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
    if (selectedClient?.id === updated.id) {
      setSelectedClient(updated);
    }
  }

  // Handle action confirmation (suspend, reactivate, block, unblock)
  function handleConfirmAction(clientId, actionType, details) {
    let nextStatus = "Active";
    if (actionType === "suspend") nextStatus = "Suspended";
    if (actionType === "block") nextStatus = "Blocked";
    if (actionType === "reactivate" || actionType === "unblock") nextStatus = "Active";

    setClients((prev) =>
      prev.map((c) =>
        c.id === clientId ? { ...c, accountStatus: nextStatus } : c
      )
    );

    if (selectedClient?.id === clientId) {
      setSelectedClient((prev) => ({ ...prev, accountStatus: nextStatus }));
    }

    const actionLabel =
      actionType === "suspend"
        ? "suspended"
        : actionType === "block"
        ? "blocked permanently"
        : "reactivated";

    showToast(`Client ${clientId} has been ${actionLabel}`, "success");
  }

  // Pagination Slice
  const totalItems = filteredClients.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedClients = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredClients.slice(start, start + pageSize);
  }, [filteredClients, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Fixed Left Sidebar (active: clients) */}
      <SuperAdminSidebar
        activeNav="clients"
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
                  Clients Management
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold border border-violet-100 shadow-2xs">
                  <UserCheck className="w-3.5 h-3.5 text-violet-600" />
                  <span>Buyers & Organizations</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                View and manage all clients registered on the marketplace.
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
          <AdminClientsStats stats={CLIENT_STATS} />

          {/* 4. Filter Toolbar & Search */}
          <AdminClientsFilters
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
            dateFilter={dateFilter}
            onDateFilterChange={(d) => {
              setDateFilter(d);
              setCurrentPage(1);
            }}
            ordersFilter={ordersFilter}
            onOrdersFilterChange={(o) => {
              setOrdersFilter(o);
              setCurrentPage(1);
            }}
            spendingFilter={spendingFilter}
            onSpendingFilterChange={(sp) => {
              setSpendingFilter(sp);
              setCurrentPage(1);
            }}
            sortBy={sortBy}
            onSortChange={(sb) => {
              setSortBy(sb);
              setCurrentPage(1);
            }}
            onResetFilters={handleResetFilters}
            onExportCSV={handleExportCSV}
            totalResults={filteredClients.length}
          />

          {/* 5. Clients Data Table OR Empty State */}
          {paginatedClients.length === 0 ? (
            <AdminClientsEmptyState onResetFilters={handleResetFilters} />
          ) : (
            <div className="space-y-4">
              <AdminClientsTable
                clients={paginatedClients}
                onSelectClient={(c) => setSelectedClient(c)}
                onViewDashboard={(c) => setDashboardInspectClient(c)}
                onViewOrderHistory={(c) => setOrderHistoryClient(c)}
                onEditProfile={(c) => setEditingClient(c)}
                onTriggerSuspend={(c) =>
                  setActionConfirm({ isOpen: true, client: c, type: "suspend" })
                }
                onTriggerReactivate={(c) =>
                  setActionConfirm({ isOpen: true, client: c, type: "reactivate" })
                }
                onTriggerBlock={(c) =>
                  setActionConfirm({ isOpen: true, client: c, type: "block" })
                }
                onTriggerUnblock={(c) =>
                  setActionConfirm({ isOpen: true, client: c, type: "unblock" })
                }
              />

              {/* 6. Pagination Controls */}
              <AdminClientsPagination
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

      {/* 7. Slide-out Client Details Side Panel */}
      {selectedClient && (
        <AdminClientDetailsSidePanel
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
          onManageAsClient={(c) => setDashboardInspectClient(c)}
          onEditProfile={(c) => setEditingClient(c)}
          onViewOrderHistory={(c) => setOrderHistoryClient(c)}
          onTriggerSuspend={(c) =>
            setActionConfirm({ isOpen: true, client: c, type: "suspend" })
          }
          onTriggerReactivate={(c) =>
            setActionConfirm({ isOpen: true, client: c, type: "reactivate" })
          }
          onTriggerBlock={(c) =>
            setActionConfirm({ isOpen: true, client: c, type: "block" })
          }
          onTriggerUnblock={(c) =>
            setActionConfirm({ isOpen: true, client: c, type: "unblock" })
          }
        />
      )}

      {/* 8. Edit Client Record Modal */}
      <AdminClientEditModal
        isOpen={Boolean(editingClient)}
        onClose={() => setEditingClient(null)}
        client={editingClient}
        onSave={handleSaveEditedClient}
      />

      {/* 9. Action Confirmation Modal (Suspend, Block, Reactivate) */}
      <AdminClientActionConfirmModal
        isOpen={actionConfirm.isOpen}
        onClose={() =>
          setActionConfirm({ isOpen: false, client: null, type: null })
        }
        client={actionConfirm.client}
        actionType={actionConfirm.type}
        onConfirm={handleConfirmAction}
      />

      {/* 10. Read-Only Admin Dashboard Inspection Modal */}
      <AdminClientReadOnlyDashboardModal
        isOpen={Boolean(dashboardInspectClient)}
        onClose={() => setDashboardInspectClient(null)}
        client={dashboardInspectClient}
      />

      {/* 11. View Order History Ledger Modal */}
      <AdminClientOrderHistoryModal
        isOpen={Boolean(orderHistoryClient)}
        onClose={() => setOrderHistoryClient(null)}
        client={orderHistoryClient}
      />
    </div>
  );
}
