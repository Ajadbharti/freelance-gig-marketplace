"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminCategoriesStats from "./AdminCategoriesStats";
import AdminCategoriesToolbar from "./AdminCategoriesToolbar";
import AdminCategoriesGrid from "./AdminCategoriesGrid";
import AdminCategoriesTable from "./AdminCategoriesTable";
import AdminCategoriesPagination from "./AdminCategoriesPagination";
import AdminCategoriesEmptyState from "./AdminCategoriesEmptyState";
import AdminCategoryDetailsDrawer from "./AdminCategoryDetailsDrawer";
import AdminCategoryModal from "./AdminCategoryModal";
import AdminCategoryDeleteModal from "./AdminCategoryDeleteModal";
import {
  INITIAL_CATEGORIES_DATA,
} from "./adminCategoriesData";
import { useToast } from "@/components/ui/ToastProvider";
import { Download, Layers, Plus, Sparkles } from "lucide-react";

export default function AdminCategoriesView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Categories Data State
  const [categories, setCategories] = useState(INITIAL_CATEGORIES_DATA);

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'Active' | 'Inactive'
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'table'

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Drawer State
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [categoryModal, setCategoryModal] = useState({
    isOpen: false,
    mode: "add", // 'add' | 'edit'
    category: null,
  });
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    category: null,
  });

  // Dynamic Statistics computed from live state
  const stats = useMemo(() => {
    const totalCategories = categories.length;
    const activeCategories = categories.filter((c) => c.status === "Active").length;
    const inactiveCategories = categories.filter((c) => c.status === "Inactive").length;
    const totalGigsAcrossCategories = categories.reduce(
      (acc, c) => acc + (c.gigsCount || 0),
      0
    );
    const totalSubcategories = categories.reduce(
      (acc, c) => acc + (c.subcategories?.length || 0),
      0
    );

    return {
      totalCategories,
      activeCategories,
      inactiveCategories,
      totalGigsAcrossCategories,
      totalSubcategories,
      growthPercentage: "+2 new this quarter",
    };
  }, [categories]);

  // Filtered Categories
  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => {
      // 1. Search filter
      const query = searchQuery.trim().toLowerCase();
      if (query) {
        const matchesName = cat.name.toLowerCase().includes(query);
        const matchesSlug = cat.slug.toLowerCase().includes(query);
        const matchesDesc = cat.description.toLowerCase().includes(query);
        const matchesSub = cat.subcategories?.some((s) =>
          s.toLowerCase().includes(query)
        );
        const matchesSkills = cat.topSkills?.some((s) =>
          s.toLowerCase().includes(query)
        );

        if (!matchesName && !matchesSlug && !matchesDesc && !matchesSub && !matchesSkills) {
          return false;
        }
      }

      // 2. Status filter
      if (statusFilter !== "all" && cat.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [categories, searchQuery, statusFilter]);

  // Paginated Slices
  const totalPages = Math.ceil(filteredCategories.length / pageSize) || 1;
  const paginatedCategories = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredCategories.slice(start, start + pageSize);
  }, [filteredCategories, currentPage, pageSize]);

  // Handlers
  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (size) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  const handleOpenDrawer = (cat) => {
    setSelectedCategory(cat);
    setIsDrawerOpen(true);
  };

  const handleAddNewCategory = () => {
    setCategoryModal({
      isOpen: true,
      mode: "add",
      category: null,
    });
  };

  const handleEditCategory = (cat) => {
    setCategoryModal({
      isOpen: true,
      mode: "edit",
      category: cat,
    });
  };

  const handleToggleStatus = (catId) => {
    setCategories((prev) =>
      prev.map((c) => {
        if (c.id === catId) {
          const nextStatus = c.status === "Active" ? "Inactive" : "Active";
          showToast(
            `Category "${c.name}" is now ${nextStatus.toLowerCase()}`,
            "success"
          );
          return { ...c, status: nextStatus };
        }
        return c;
      })
    );

    // Update selected category in drawer if open
    if (selectedCategory && selectedCategory.id === catId) {
      setSelectedCategory((prev) => ({
        ...prev,
        status: prev.status === "Active" ? "Inactive" : "Active",
      }));
    }
  };

  const handleDeleteCategory = (cat) => {
    setDeleteModal({
      isOpen: true,
      category: cat,
    });
  };

  const handleConfirmDelete = (catId) => {
    const toDelete = categories.find((c) => c.id === catId);
    setCategories((prev) => prev.filter((c) => c.id !== catId));

    if (selectedCategory && selectedCategory.id === catId) {
      setIsDrawerOpen(false);
      setSelectedCategory(null);
    }

    showToast(
      `Category "${toDelete?.name || catId}" deleted successfully`,
      "success"
    );
  };

  const handleSaveCategory = (categoryData) => {
    if (categoryModal.mode === "add") {
      setCategories((prev) => [categoryData, ...prev]);
      showToast(
        `Category "${categoryData.name}" created successfully!`,
        "success"
      );
    } else {
      setCategories((prev) =>
        prev.map((c) => (c.id === categoryData.id ? categoryData : c))
      );
      showToast(
        `Category "${categoryData.name}" updated successfully!`,
        "success"
      );

      if (selectedCategory && selectedCategory.id === categoryData.id) {
        setSelectedCategory(categoryData);
      }
    }
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    const headers = [
      "ID",
      "Category Name",
      "Slug",
      "Status",
      "Total Gigs",
      "Delivered Orders",
      "Avg Price (USD)",
      "Subcategories Count",
      "Subcategories List",
      "Created Date",
    ];

    const rows = filteredCategories.map((c) => [
      c.id,
      `"${c.name.replace(/"/g, '""')}"`,
      c.slug,
      c.status,
      c.gigsCount,
      c.totalOrdersDelivered || 0,
      c.avgPrice || 0,
      c.subcategories?.length || 0,
      `"${(c.subcategories || []).join(", ").replace(/"/g, '""')}"`,
      c.createdDate,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `gigmarket-categories-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("Categories catalog exported to CSV", "success");
  };

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Fixed Left Sidebar (active: categories) */}
      <SuperAdminSidebar
        activeNav="categories"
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
                  Categories Management
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 text-violet-800 text-xs font-bold border border-violet-200 shadow-2xs">
                  <Layers className="w-3.5 h-3.5 text-violet-600" />
                  <span>Marketplace Taxonomy</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                Create, organize, and manage marketplace gig categories, navigation taxonomy, and subcategories.
              </p>
            </div>

            {/* Header Action Buttons */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportCSV}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold shadow-2xs transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>Export Catalog</span>
              </button>

              <button
                type="button"
                onClick={handleAddNewCategory}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs shadow-violet-500/20 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Category</span>
              </button>
            </div>
          </div>

          {/* 3. Statistics Cards */}
          <AdminCategoriesStats stats={stats} />

          {/* 4. Search, Filters, View Switcher & Toolbar */}
          <AdminCategoriesToolbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            statusFilter={statusFilter}
            onStatusFilterChange={handleStatusFilterChange}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onAddNewCategory={handleAddNewCategory}
            onExportCSV={handleExportCSV}
            totalResults={filteredCategories.length}
          />

          {/* 5. Main Content: Grid vs Table vs Empty State */}
          {filteredCategories.length === 0 ? (
            <AdminCategoriesEmptyState
              searchQuery={searchQuery}
              statusFilter={statusFilter}
              onResetFilters={() => {
                setSearchQuery("");
                setStatusFilter("all");
                setGlobalSearch("");
              }}
              onAddNewCategory={handleAddNewCategory}
            />
          ) : viewMode === "grid" ? (
            <AdminCategoriesGrid
              categories={paginatedCategories}
              onSelectCategory={handleOpenDrawer}
              onEditCategory={handleEditCategory}
              onToggleStatus={handleToggleStatus}
              onDeleteCategory={handleDeleteCategory}
            />
          ) : (
            <AdminCategoriesTable
              categories={paginatedCategories}
              onSelectCategory={handleOpenDrawer}
              onEditCategory={handleEditCategory}
              onToggleStatus={handleToggleStatus}
              onDeleteCategory={handleDeleteCategory}
            />
          )}

          {/* 6. Pagination */}
          {filteredCategories.length > 0 && (
            <AdminCategoriesPagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={filteredCategories.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={handlePageSizeChange}
            />
          )}
        </main>
      </div>

      {/* Slide-out Category Details Drawer */}
      <AdminCategoryDetailsDrawer
        category={selectedCategory}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedCategory(null);
        }}
        onEdit={handleEditCategory}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDeleteCategory}
      />

      {/* Add / Edit Category Modal */}
      <AdminCategoryModal
        isOpen={categoryModal.isOpen}
        mode={categoryModal.mode}
        category={categoryModal.category}
        onClose={() =>
          setCategoryModal({ isOpen: false, mode: "add", category: null })
        }
        onSave={handleSaveCategory}
      />

      {/* Smart Delete Confirmation Modal */}
      <AdminCategoryDeleteModal
        isOpen={deleteModal.isOpen}
        category={deleteModal.category}
        onClose={() => setDeleteModal({ isOpen: false, category: null })}
        onConfirmDelete={handleConfirmDelete}
      />
    </div>
  );
}
