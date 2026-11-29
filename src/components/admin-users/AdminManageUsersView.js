"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminUsersStats from "./AdminUsersStats";
import AdminUsersFilters from "./AdminUsersFilters";
import AdminUsersTable from "./AdminUsersTable";
import AdminUsersEmptyState from "./AdminUsersEmptyState";
import AdminUsersPagination from "./AdminUsersPagination";
import AdminUserDetailsSidePanel from "./AdminUserDetailsSidePanel";
import AdminUserEditModal from "./AdminUserEditModal";
import AdminUserActionConfirmModal from "./AdminUserActionConfirmModal";
import AdminReadOnlyDashboardModal from "./AdminReadOnlyDashboardModal";
import {
  INITIAL_USERS_DATA,
  ROLE_COUNTS,
  USER_STATS,
} from "./adminUsersData";
import { useToast } from "@/components/ui/ToastProvider";
import { Sparkles, Users } from "lucide-react";

export default function AdminManageUsersView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Users Data State
  const [users, setUsers] = useState(INITIAL_USERS_DATA);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [roleTab, setRoleTab] = useState("all"); // 'all' | 'freelancers' | 'clients'
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'Active' | 'Suspended' | 'Blocked'
  const [dateFilter, setDateFilter] = useState("all"); // 'all' | '7days' | '30days' | 'thisYear'
  const [sortBy, setSortBy] = useState("newest"); // 'newest' | 'oldest' | 'name' | 'orders'

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Panels State
  const [selectedUser, setSelectedUser] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [actionConfirm, setActionConfirm] = useState({ isOpen: false, user: null, type: null });
  const [dashboardInspectUser, setDashboardInspectUser] = useState(null);

  // Combined search term (from header or table filter)
  const activeSearch = searchQuery || globalSearch;

  // Filter & Sort Logic
  const filteredUsers = useMemo(() => {
    let result = [...users];

    // 1. Search Query
    if (activeSearch.trim()) {
      const q = activeSearch.toLowerCase().trim();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.id.toLowerCase().includes(q) ||
          (u.location && u.location.toLowerCase().includes(q))
      );
    }

    // 2. Role Filter Tab
    if (roleTab === "freelancers") {
      result = result.filter((u) => u.role === "Freelancer");
    } else if (roleTab === "clients") {
      result = result.filter((u) => u.role === "Client");
    }

    // 3. Status Filter
    if (statusFilter !== "all") {
      result = result.filter((u) => u.status === statusFilter);
    }

    // 4. Registration Date Filter
    if (dateFilter === "7days") {
      result = result.filter((u) => u.registeredDate.includes("Nov 2026") || u.registeredDate.includes("ago"));
    }

    // 5. Sorting
    result.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "orders") {
        return b.totalOrders - a.totalOrders;
      }
      if (sortBy === "oldest") {
        return a.id.localeCompare(b.id);
      }
      // 'newest' by default
      return b.id.localeCompare(a.id);
    });

    return result;
  }, [users, activeSearch, roleTab, statusFilter, dateFilter, sortBy]);

  // Dynamic role counts
  const roleCounts = useMemo(() => {
    return {
      all: users.length,
      freelancers: users.filter((u) => u.role === "Freelancer").length,
      clients: users.filter((u) => u.role === "Client").length,
    };
  }, [users]);

  // Reset all filters
  function handleResetFilters() {
    setSearchQuery("");
    setGlobalSearch("");
    setRoleTab("all");
    setStatusFilter("all");
    setDateFilter("all");
    setSortBy("newest");
    setCurrentPage(1);
  }

  // Save edited user
  function handleSaveEditedUser(updatedUser) {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    if (selectedUser?.id === updatedUser.id) {
      setSelectedUser(updatedUser);
    }
  }

  // Handle action confirmation (suspend, reactivate, block, unblock)
  function handleConfirmAction(userId, actionType, reason) {
    let nextStatus = "Active";
    if (actionType === "suspend") nextStatus = "Suspended";
    if (actionType === "block") nextStatus = "Blocked";
    if (actionType === "reactivate" || actionType === "unblock") nextStatus = "Active";

    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: nextStatus } : u))
    );

    if (selectedUser?.id === userId) {
      setSelectedUser((prev) => ({ ...prev, status: nextStatus }));
    }

    showToast(
      `User ${actionType === "suspend" ? "suspended" : actionType === "block" ? "blocked" : "reactivated"} successfully`,
      "success"
    );
  }

  // Pagination Slice
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Fixed Left Sidebar (active: users) */}
      <SuperAdminSidebar
        activeNav="users"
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-200/80">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
                  Manage Users
                </h1>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold border border-violet-100 shadow-2xs">
                  <Users className="w-3.5 h-3.5 text-violet-600" />
                  <span>Governance & Accounts</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                View, monitor, and manage all registered clients and freelancers.
              </p>
            </div>
          </div>

          {/* 3. User Statistics Cards */}
          <AdminUsersStats stats={USER_STATS} />

          {/* 4 & 5. User Role Tabs, Search & Filters */}
          <AdminUsersFilters
            searchQuery={searchQuery}
            onSearchChange={(q) => {
              setSearchQuery(q);
              setCurrentPage(1);
            }}
            roleTab={roleTab}
            onRoleTabChange={(t) => {
              setRoleTab(t);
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
            sortBy={sortBy}
            onSortChange={(sb) => {
              setSortBy(sb);
              setCurrentPage(1);
            }}
            onResetFilters={handleResetFilters}
            roleCounts={roleCounts}
          />

          {/* 6. Users Table OR Empty State */}
          {paginatedUsers.length === 0 ? (
            <AdminUsersEmptyState onResetFilters={handleResetFilters} />
          ) : (
            <div className="space-y-4">
              <AdminUsersTable
                users={paginatedUsers}
                onSelectUser={(u) => setSelectedUser(u)}
                onViewDashboard={(u) => setDashboardInspectUser(u)}
                onEditUser={(u) => setEditingUser(u)}
                onTriggerSuspend={(u) =>
                  setActionConfirm({ isOpen: true, user: u, type: "suspend" })
                }
                onTriggerReactivate={(u) =>
                  setActionConfirm({ isOpen: true, user: u, type: "reactivate" })
                }
                onTriggerBlock={(u) =>
                  setActionConfirm({ isOpen: true, user: u, type: "block" })
                }
                onTriggerUnblock={(u) =>
                  setActionConfirm({ isOpen: true, user: u, type: "unblock" })
                }
                onViewOrderHistory={(u) =>
                  showToast(`Filtering orders for ${u.name}...`, "info")
                }
              />

              {/* 9. Pagination */}
              <AdminUsersPagination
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

      {/* 8. User Details Side Panel */}
      {selectedUser && (
        <AdminUserDetailsSidePanel
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onManageAsUser={(u) => setDashboardInspectUser(u)}
          onEditUser={(u) => setEditingUser(u)}
          onTriggerSuspend={(u) =>
            setActionConfirm({ isOpen: true, user: u, type: "suspend" })
          }
          onTriggerReactivate={(u) =>
            setActionConfirm({ isOpen: true, user: u, type: "reactivate" })
          }
          onTriggerBlock={(u) =>
            setActionConfirm({ isOpen: true, user: u, type: "block" })
          }
          onTriggerUnblock={(u) =>
            setActionConfirm({ isOpen: true, user: u, type: "unblock" })
          }
        />
      )}

      {/* Edit User Record Modal */}
      <AdminUserEditModal
        isOpen={Boolean(editingUser)}
        onClose={() => setEditingUser(null)}
        user={editingUser}
        onSaveUser={handleSaveEditedUser}
      />

      {/* Action Confirmation Modal (Suspend / Block / Reactivate) */}
      <AdminUserActionConfirmModal
        isOpen={actionConfirm.isOpen}
        onClose={() => setActionConfirm({ isOpen: false, user: null, type: null })}
        user={actionConfirm.user}
        actionType={actionConfirm.type}
        onConfirm={handleConfirmAction}
      />

      {/* Read-Only Admin Dashboard Inspection Modal */}
      <AdminReadOnlyDashboardModal
        isOpen={Boolean(dashboardInspectUser)}
        onClose={() => setDashboardInspectUser(null)}
        user={dashboardInspectUser}
      />
    </div>
  );
}
