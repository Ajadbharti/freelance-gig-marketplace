"use client";

import { useState, useMemo } from "react";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import FreelancerPortfolioHeader from "./FreelancerPortfolioHeader";
import FreelancerPortfolioStats from "./FreelancerPortfolioStats";
import FreelancerPortfolioFilters from "./FreelancerPortfolioFilters";
import FreelancerProjectCard from "./FreelancerProjectCard";
import AddProjectModal from "./AddProjectModal";
import ProjectPreviewModal from "./ProjectPreviewModal";
import FreelancerPortfolioEmptyState from "./FreelancerPortfolioEmptyState";
import FreelancerPortfolioPagination from "./FreelancerPortfolioPagination";
import {
  PORTFOLIO_STATS,
  INITIAL_PORTFOLIO_PROJECTS,
} from "./portfolioData";
import { useToast } from "@/components/ui/ToastProvider";

const ITEMS_PER_PAGE = 6;

export default function FreelancerPortfolioView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Projects State
  const [projects, setProjects] = useState(INITIAL_PORTFOLIO_PROJECTS);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [skillFilter, setSkillFilter] = useState("All Technologies");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all' | 'published' | 'draft'
  const [sortBy, setSortBy] = useState("newest"); // 'newest' | 'oldest' | 'mostViewed'

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);

  // Modal States
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [previewProject, setPreviewProject] = useState(null);

  // Stats calculation
  const stats = useMemo(() => {
    const total = projects.length;
    const published = projects.filter((p) => p.status === "Published").length;
    const draft = projects.filter((p) => p.status === "Draft").length;
    const viewsNum = projects.reduce((acc, p) => acc + (p.viewsCount || 0), 0);
    return {
      totalProjects: total,
      publishedProjects: published,
      draftProjects: draft,
      totalViews: viewsNum > 0 ? viewsNum.toLocaleString() : PORTFOLIO_STATS.totalViews,
      viewsGrowth: PORTFOLIO_STATS.viewsGrowth,
    };
  }, [projects]);

  // Tab counts
  const tabCounts = useMemo(() => {
    return {
      all: projects.length,
      published: projects.filter((p) => p.status === "Published").length,
      draft: projects.filter((p) => p.status === "Draft").length,
    };
  }, [projects]);

  // Filtering & Sorting
  const filteredProjects = useMemo(() => {
    let result = [...projects];

    // 1. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    }

    // 2. Category Filter
    if (categoryFilter !== "All Categories") {
      result = result.filter((p) => p.category === categoryFilter);
    }

    // 3. Skill Filter
    if (skillFilter !== "All Technologies") {
      result = result.filter((p) =>
        p.technologies.some((t) => t.toLowerCase() === skillFilter.toLowerCase())
      );
    }

    // 4. Status Filter
    if (statusFilter === "published") {
      result = result.filter((p) => p.status === "Published");
    } else if (statusFilter === "draft") {
      result = result.filter((p) => p.status === "Draft");
    }

    // 5. Sorting
    result.sort((a, b) => {
      if (sortBy === "mostViewed") {
        return (b.viewsCount || 0) - (a.viewsCount || 0);
      }
      if (sortBy === "oldest") {
        return a.id.localeCompare(b.id);
      }
      // 'newest' default
      return b.id.localeCompare(a.id);
    });

    return result;
  }, [projects, searchQuery, categoryFilter, skillFilter, statusFilter, sortBy]);

  // Reset Filters
  function handleResetFilters() {
    setSearchQuery("");
    setCategoryFilter("All Categories");
    setSkillFilter("All Technologies");
    setStatusFilter("all");
    setSortBy("newest");
    setCurrentPage(1);
  }

  // Save Project (Add or Edit)
  function handleSaveProject(projectData) {
    if (editingProject) {
      setProjects((prev) =>
        prev.map((p) => (p.id === projectData.id ? { ...p, ...projectData } : p))
      );
      showToast("Project updated successfully!", "success");
    } else {
      setProjects((prev) => [projectData, ...prev]);
      showToast(
        projectData.status === "Published"
          ? "New project published to your portfolio!"
          : "Project saved as draft",
        "success"
      );
    }
    setEditingProject(null);
  }

  // Delete Project
  function handleDeleteProject(id) {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    showToast("Project removed from portfolio", "info");
  }

  // Edit Project Handler
  function handleOpenEdit(project) {
    setEditingProject(project);
    setAddModalOpen(true);
  }

  // Pagination Slice
  const totalItems = filteredProjects.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  const isFiltered =
    Boolean(searchQuery) ||
    categoryFilter !== "All Categories" ||
    skillFilter !== "All Technologies" ||
    statusFilter !== "all" ||
    sortBy !== "newest";

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: portfolio) */}
      <FreelancerDashboardSidebar
        activeNav="portfolio"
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
          <FreelancerPortfolioHeader
            onOpenAddProject={() => {
              setEditingProject(null);
              setAddModalOpen(true);
            }}
          />

          {/* 3. Portfolio Statistics */}
          <FreelancerPortfolioStats stats={stats} />

          {/* 4. Search and Filters */}
          <FreelancerPortfolioFilters
            searchQuery={searchQuery}
            onSearchChange={(q) => {
              setSearchQuery(q);
              setCurrentPage(1);
            }}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={(c) => {
              setCategoryFilter(c);
              setCurrentPage(1);
            }}
            skillFilter={skillFilter}
            onSkillFilterChange={(s) => {
              setSkillFilter(s);
              setCurrentPage(1);
            }}
            statusFilter={statusFilter}
            onStatusFilterChange={(st) => {
              setStatusFilter(st);
              setCurrentPage(1);
            }}
            sortBy={sortBy}
            onSortChange={(sb) => {
              setSortBy(sb);
              setCurrentPage(1);
            }}
            onResetFilters={handleResetFilters}
            counts={tabCounts}
          />

          {/* 5. Project Grid OR Empty State */}
          {paginatedProjects.length === 0 ? (
            <FreelancerPortfolioEmptyState
              isFiltered={isFiltered}
              onResetFilters={handleResetFilters}
              onOpenAddProject={() => {
                setEditingProject(null);
                setAddModalOpen(true);
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProjects.map((project) => (
                <FreelancerProjectCard
                  key={project.id}
                  project={project}
                  onViewProject={(p) => setPreviewProject(p)}
                  onEditProject={handleOpenEdit}
                  onDeleteProject={handleDeleteProject}
                />
              ))}
            </div>
          )}

          {/* 9. Pagination */}
          <FreelancerPortfolioPagination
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

      {/* 6. Add / Edit Project Modal */}
      <AddProjectModal
        isOpen={addModalOpen}
        onClose={() => {
          setAddModalOpen(false);
          setEditingProject(null);
        }}
        onSaveProject={handleSaveProject}
        initialProject={editingProject}
      />

      {/* 7. Project Detail Preview Modal */}
      <ProjectPreviewModal
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        project={previewProject}
      />
    </div>
  );
}
