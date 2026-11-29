"use client";

import { useState, useMemo } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminApprovalsStats from "./AdminApprovalsStats";
import AdminApprovalsTabs from "./AdminApprovalsTabs";
import AdminApprovalsTable from "./AdminApprovalsTable";
import AdminApprovalsEmptyState from "./AdminApprovalsEmptyState";
import AdminApprovalsPagination from "./AdminApprovalsPagination";
import AdminGigReviewDrawer from "./AdminGigReviewDrawer";
import AdminReviewFeedbackModal from "./AdminReviewFeedbackModal";
import AdminApproveConfirmModal from "./AdminApproveConfirmModal";
import {
  APPROVAL_STATS,
  INITIAL_SUBMISSIONS_DATA,
} from "./adminApprovalsData";
import { useToast } from "@/components/ui/ToastProvider";
import { Clock, RefreshCw, Shield, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminGigApprovalsView() {
  const router = useRouter();
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Submissions Data State
  const [submissions, setSubmissions] = useState(INITIAL_SUBMISSIONS_DATA);

  // Tab & Filters State
  const [activeTab, setActiveTab] = useState("Pending"); // 'Pending' | 'Approved' | 'Rejected'
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Modals & Drawer State
  const [reviewingSubmission, setReviewingSubmission] = useState(null);
  const [feedbackModal, setFeedbackModal] = useState({
    isOpen: false,
    submission: null,
    actionType: "reject", // 'reject' | 'changes'
  });
  const [approveConfirmModal, setApproveConfirmModal] = useState({
    isOpen: false,
    submission: null,
  });

  // Dynamic Tab Counts
  const tabCounts = useMemo(() => {
    return {
      pending: submissions.filter((s) => s.status === "Pending").length,
      approved: submissions.filter((s) => s.status === "Approved").length,
      rejected: submissions.filter((s) => s.status === "Rejected" || s.status === "Changes Requested").length,
    };
  }, [submissions]);

  // Dynamic Header Stats
  const dynamicStats = useMemo(() => {
    return {
      ...APPROVAL_STATS,
      pendingReview: tabCounts.pending,
      approvedToday: tabCounts.approved,
      rejectedToday: tabCounts.rejected,
      totalReviewed: tabCounts.approved + tabCounts.rejected + 120,
    };
  }, [tabCounts]);

  // Combined Search
  const activeSearch = searchQuery || globalSearch;

  // Filtered Submissions by Tab, Search, and Category
  const filteredSubmissions = useMemo(() => {
    let result = [...submissions];

    // 1. Tab Filter
    if (activeTab === "Pending") {
      result = result.filter((s) => s.status === "Pending");
    } else if (activeTab === "Approved") {
      result = result.filter((s) => s.status === "Approved");
    } else if (activeTab === "Rejected") {
      result = result.filter((s) => s.status === "Rejected" || s.status === "Changes Requested");
    }

    // 2. Search Query
    if (activeSearch.trim()) {
      const q = activeSearch.toLowerCase().trim();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.gigId.toLowerCase().includes(q) ||
          s.freelancer.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // 3. Category Filter
    if (categoryFilter !== "all") {
      result = result.filter((s) => s.category === categoryFilter);
    }

    return result;
  }, [submissions, activeTab, activeSearch, categoryFilter]);

  // Refresh Queue Simulation
  function handleRefreshQueue() {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast("Moderation review queue refreshed and synced", "info");
    }, 600);
  }

  // Final Approve Submission
  function handleConfirmApproval(submissionId) {
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const dateStr = `Today, ${timestamp}`;

    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              status: "Approved",
              reviewer: "Sarah Jenkins (Super Admin)",
              reviewedDate: dateStr,
              reviewFeedback: "Checked against all 7 quality standards. Approved for live marketplace publication.",
            }
          : s
      )
    );

    if (reviewingSubmission?.id === submissionId) {
      setReviewingSubmission((prev) => ({
        ...prev,
        status: "Approved",
        reviewer: "Sarah Jenkins (Super Admin)",
        reviewedDate: dateStr,
        reviewFeedback: "Checked against all 7 quality standards. Approved for live marketplace publication.",
      }));
    }

    showToast(`Submission ${submissionId} approved and published to catalog!`, "success");
  }

  // Handle Reject or Request Changes Submit
  function handleFeedbackSubmit(submissionId, actionType, details) {
    const nextStatus = actionType === "reject" ? "Rejected" : "Changes Requested";
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const dateStr = `Today, ${timestamp}`;

    const feedbackNote = details.feedback
      ? `${details.reason}: ${details.feedback}`
      : details.reason;

    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? {
              ...s,
              status: nextStatus,
              reviewer: "Sarah Jenkins (Super Admin)",
              reviewedDate: dateStr,
              reviewFeedback: feedbackNote,
            }
          : s
      )
    );

    if (reviewingSubmission?.id === submissionId) {
      setReviewingSubmission((prev) => ({
        ...prev,
        status: nextStatus,
        reviewer: "Sarah Jenkins (Super Admin)",
        reviewedDate: dateStr,
        reviewFeedback: feedbackNote,
      }));
    }

    showToast(
      actionType === "reject"
        ? `Submission ${submissionId} rejected with guidance sent to specialist.`
        : `Changes requested for ${submissionId}. Returned to specialist.`,
      actionType === "reject" ? "error" : "info"
    );
  }

  // Pagination Slice
  const totalItems = filteredSubmissions.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const paginatedSubmissions = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredSubmissions.slice(start, start + pageSize);
  }, [filteredSubmissions, currentPage, pageSize]);

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Fixed Left Sidebar (active: gig-approvals) */}
      <SuperAdminSidebar
        activeNav="gig-approvals"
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
                  Gig Approvals
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200 shadow-2xs">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>Quality Assurance Queue</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                Review freelancer submissions and decide which gigs can be published on the marketplace.
              </p>
            </div>

            {/* Quick Refresh Button */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleRefreshQueue}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold shadow-2xs transition cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-violet-600 ${
                    isRefreshing ? "animate-spin" : ""
                  }`}
                />
                <span>Refresh Queue</span>
              </button>
            </div>
          </div>

          {/* 3. Statistics Cards */}
          <AdminApprovalsStats stats={dynamicStats} />

          {/* 4. Approval Tabs & Search Toolbar */}
          <AdminApprovalsTabs
            activeTab={activeTab}
            onTabChange={(t) => {
              setActiveTab(t);
              setCurrentPage(1);
            }}
            tabCounts={tabCounts}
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
            onRefresh={handleRefreshQueue}
            isRefreshing={isRefreshing}
          />

          {/* 5. Submissions Data Table OR Empty State */}
          {paginatedSubmissions.length === 0 ? (
            <AdminApprovalsEmptyState
              activeTab={activeTab}
              onResetFilters={() => {
                setSearchQuery("");
                setGlobalSearch("");
                setCategoryFilter("all");
              }}
            />
          ) : (
            <div className="space-y-4">
              <AdminApprovalsTable
                submissions={paginatedSubmissions}
                onReviewGig={(sub) => setReviewingSubmission(sub)}
                onQuickApprove={(sub) =>
                  setApproveConfirmModal({ isOpen: true, submission: sub })
                }
                onQuickReject={(sub) =>
                  setFeedbackModal({ isOpen: true, submission: sub, actionType: "reject" })
                }
                onRequestChanges={(sub) =>
                  setFeedbackModal({ isOpen: true, submission: sub, actionType: "changes" })
                }
                onViewFreelancer={(freelancer) => {
                  showToast(`Opening specialist ${freelancer.name} dossier...`, "info");
                  router.push("/admin/freelancers");
                }}
              />

              {/* 6. Pagination Controls */}
              <AdminApprovalsPagination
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

      {/* 7. Large Side Panel Review Drawer */}
      {reviewingSubmission && (
        <AdminGigReviewDrawer
          submission={reviewingSubmission}
          onClose={() => setReviewingSubmission(null)}
          onApprove={(sub) => {
            setApproveConfirmModal({ isOpen: true, submission: sub });
          }}
          onReject={(sub) => {
            setFeedbackModal({ isOpen: true, submission: sub, actionType: "reject" });
          }}
          onRequestChanges={(sub) => {
            setFeedbackModal({ isOpen: true, submission: sub, actionType: "changes" });
          }}
          onViewFreelancer={(freelancer) => {
            showToast(`Opening specialist ${freelancer.name} dossier...`, "info");
            router.push("/admin/freelancers");
          }}
        />
      )}

      {/* 8. Rejection / Request Changes Feedback Modal */}
      <AdminReviewFeedbackModal
        isOpen={feedbackModal.isOpen}
        onClose={() =>
          setFeedbackModal({ isOpen: false, submission: null, actionType: "reject" })
        }
        submission={feedbackModal.submission}
        actionType={feedbackModal.actionType}
        onSubmit={handleFeedbackSubmit}
      />

      {/* 9. Final Approval Confirmation Modal */}
      <AdminApproveConfirmModal
        isOpen={approveConfirmModal.isOpen}
        onClose={() =>
          setApproveConfirmModal({ isOpen: false, submission: null })
        }
        submission={approveConfirmModal.submission}
        onConfirm={handleConfirmApproval}
      />
    </div>
  );
}
