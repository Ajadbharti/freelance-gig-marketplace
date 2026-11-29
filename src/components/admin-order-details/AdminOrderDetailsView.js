"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminOrderHeader from "./AdminOrderHeader";
import AdminOrderSummaryCard from "./AdminOrderSummaryCard";
import AdminOrderPartiesCards from "./AdminOrderPartiesCards";
import AdminOrderPaymentCard from "./AdminOrderPaymentCard";
import AdminOrderTimeline from "./AdminOrderTimeline";
import AdminOrderRequirementsAndDelivery from "./AdminOrderRequirementsAndDelivery";
import AdminOrderAuditHistory from "./AdminOrderAuditHistory";
import {
  AdminOrderDetailsUpdateStatusModal,
  AdminOrderDetailsCancelModal,
  AdminOrderDetailsPaymentModal,
  AdminOrderDetailsImpersonateModal,
  AdminOrderDetailsConversationModal,
} from "./AdminOrderDetailsModals";
import AdminUserProfileModal from "@/components/admin-orders/AdminUserProfileModal";
import { getOrderDetailsById } from "./adminOrderDetailsData";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminOrderDetailsView({ orderId = "ORD-88219" }) {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Load initial order data
  const initialOrder = useMemo(() => getOrderDetailsById(orderId), [orderId]);
  const [order, setOrder] = useState(initialOrder);

  // Modals state
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isConversationModalOpen, setIsConversationModalOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

  const [impersonateModal, setImpersonateModal] = useState({
    isOpen: false,
    user: null,
    userType: "client",
  });

  const [userProfileModal, setUserProfileModal] = useState({
    isOpen: false,
    user: null,
    userType: "client",
  });

  // Handlers
  const handleUpdateStatus = (newStatus, reason, notifyUsers) => {
    setOrder((prev) => {
      const updated = {
        ...prev,
        status: newStatus,
        financials: {
          ...prev.financials,
          paymentStatus: newStatus === "Completed" ? "Released" : prev.financials.paymentStatus,
        },
      };

      // Add audit log event
      const newAuditLog = {
        id: `aud-manual-${Date.now()}`,
        timestamp: "Just now",
        actor: "Super Admin (Sarah Jenkins)",
        actorRole: "Platform Super Admin",
        action: `Status Transition: ${prev.status} → ${newStatus}`,
        category: "admin",
        details: `Reason: ${reason}. Notification email ${notifyUsers ? "dispatched" : "suppressed"}.`,
        ip: "10.0.4.18 (HQ-PROD)",
      };

      return {
        ...updated,
        auditHistory: [newAuditLog, ...(prev.auditHistory || [])],
      };
    });

    showToast(`Order #${order.id} status updated to "${newStatus}"`, "success");
  };

  const handleCancelOrder = (cancellationReason, refundType, notes) => {
    setOrder((prev) => {
      const updated = {
        ...prev,
        status: "Cancelled",
        financials: {
          ...prev.financials,
          paymentStatus: refundType === "full" ? "Refunded" : prev.financials.paymentStatus,
        },
      };

      const newAuditLog = {
        id: `aud-cancel-${Date.now()}`,
        timestamp: "Just now",
        actor: "Super Admin (Sarah Jenkins)",
        actorRole: "Platform Super Admin",
        action: "Administrative Order Cancellation",
        category: "admin",
        details: `Order terminated. Reason: ${cancellationReason}. Refund: ${refundType === "full" ? "100% Refunded" : "Escrow Held"}. Note: ${notes || "None"}.`,
        ip: "10.0.4.18 (HQ-PROD)",
      };

      return {
        ...updated,
        auditHistory: [newAuditLog, ...(prev.auditHistory || [])],
      };
    });

    showToast(
      `Order #${order.id} cancelled successfully (${refundType === "full" ? "Full Refund Issued" : "Escrow Held"})`,
      "success"
    );
  };

  const handleViewClientProfile = (client) => {
    setUserProfileModal({
      isOpen: true,
      user: client,
      userType: "client",
    });
  };

  const handleViewFreelancerProfile = (freelancer) => {
    setUserProfileModal({
      isOpen: true,
      user: freelancer,
      userType: "freelancer",
    });
  };

  const handleManageAsClient = (client) => {
    setImpersonateModal({
      isOpen: true,
      user: client,
      userType: "client",
    });
  };

  const handleManageAsFreelancer = (freelancer) => {
    setImpersonateModal({
      isOpen: true,
      user: freelancer,
      userType: "freelancer",
    });
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
        <SuperAdminSidebar
          activeNav="orders"
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />
        <div className="flex-1 lg:pl-72 flex flex-col min-w-0 min-h-screen">
          <SuperAdminHeader
            onOpenMobile={() => setMobileSidebarOpen(true)}
            searchQuery={globalSearch}
            onSearch={(q) => setGlobalSearch(q)}
          />
          <main className="flex-1 p-8 max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center">
            <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 max-w-md">
              <h3 className="text-lg font-bold text-slate-900">Order Not Found</h3>
              <p className="text-sm text-slate-500">
                Order "{orderId}" was not found or has been removed. Active orders placed by clients will appear here.
              </p>
              <Link
                href="/admin/orders"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-violet-600 text-white rounded-lg text-sm font-semibold hover:bg-violet-700 transition"
              >
                Back to Orders Management
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Super Admin Sidebar */}
      <SuperAdminSidebar
        activeNav="orders"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <SuperAdminHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
          searchQuery={globalSearch}
          onSearch={(q) => setGlobalSearch(q)}
        />

        {/* Page Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-7">
          {/* 1. Page Header */}
          <AdminOrderHeader
            order={order}
            onOpenStatusModal={() => setIsStatusModalOpen(true)}
            onOpenCancelModal={() => setIsCancelModalOpen(true)}
            onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
            onOpenConversationModal={() => setIsConversationModalOpen(true)}
            onOpenAuditModal={() => {
              const el = document.getElementById("audit-history-section");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          />

          {/* 2. Order Summary Card */}
          <AdminOrderSummaryCard order={order} />

          {/* 3. Client & Freelancer Two-Column Cards */}
          <AdminOrderPartiesCards
            order={order}
            onViewClientProfile={handleViewClientProfile}
            onViewFreelancerProfile={handleViewFreelancerProfile}
            onManageAsClient={handleManageAsClient}
            onManageAsFreelancer={handleManageAsFreelancer}
          />

          {/* 4. Payment Information Card */}
          <AdminOrderPaymentCard
            order={order}
            onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
          />

          {/* 5. 8-Milestone Visual Timeline */}
          <AdminOrderTimeline order={order} />

          {/* 6. Requirements, Deliveries, Revisions & Conversation */}
          <AdminOrderRequirementsAndDelivery
            order={order}
            onOpenConversationModal={() => setIsConversationModalOpen(true)}
          />

          {/* 7. Complete Activity & Audit History */}
          <div id="audit-history-section">
            <AdminOrderAuditHistory order={order} />
          </div>
        </main>
      </div>

      {/* MODALS */}
      {/* Update Status Modal */}
      <AdminOrderDetailsUpdateStatusModal
        isOpen={isStatusModalOpen}
        order={order}
        onClose={() => setIsStatusModalOpen(false)}
        onConfirmUpdate={handleUpdateStatus}
      />

      {/* Cancel Order Modal */}
      <AdminOrderDetailsCancelModal
        isOpen={isCancelModalOpen}
        order={order}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirmCancel={handleCancelOrder}
      />

      {/* Payment Details Ledger Modal */}
      <AdminOrderDetailsPaymentModal
        isOpen={isPaymentModalOpen}
        order={order}
        onClose={() => setIsPaymentModalOpen(false)}
      />

      {/* Secure Impersonation Modal */}
      <AdminOrderDetailsImpersonateModal
        isOpen={impersonateModal.isOpen}
        user={impersonateModal.user}
        userType={impersonateModal.userType}
        onClose={() =>
          setImpersonateModal({ isOpen: false, user: null, userType: "client" })
        }
      />

      {/* Full Live Conversation Modal */}
      <AdminOrderDetailsConversationModal
        isOpen={isConversationModalOpen}
        order={order}
        onClose={() => setIsConversationModalOpen(false)}
      />

      {/* User Profile Preview Modal */}
      <AdminUserProfileModal
        isOpen={userProfileModal.isOpen}
        user={userProfileModal.user}
        userType={userProfileModal.userType}
        onClose={() =>
          setUserProfileModal({ isOpen: false, user: null, userType: "client" })
        }
      />
    </div>
  );
}
