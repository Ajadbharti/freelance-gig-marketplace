"use client";

import { useState } from "react";
import Link from "next/link";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import OrderHeaderBar from "./OrderHeaderBar";
import OrderActionsBar from "./OrderActionsBar";
import OrderSummaryCard from "./OrderSummaryCard";
import OrderTimeline from "./OrderTimeline";
import OrderRequirementsCard from "./OrderRequirementsCard";
import OrderWorkProgress from "./OrderWorkProgress";
import OrderDeliverWorkCard from "./OrderDeliverWorkCard";
import OrderRevisionRequests from "./OrderRevisionRequests";
import OrderClientCard from "./OrderClientCard";
import OrderPaymentSummary from "./OrderPaymentSummary";
import OrderConversation from "./OrderConversation";
import { MOCK_ORDER_DETAIL } from "./orderDetailData";
import { useToast } from "@/components/ui/ToastProvider";

export default function FreelancerOrderDetailsView({ initialOrderId }) {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Order State
  const [order, setOrder] = useState(() => {
    if (!MOCK_ORDER_DETAIL) return null;
    return {
      ...MOCK_ORDER_DETAIL,
      id: initialOrderId || MOCK_ORDER_DETAIL.id,
    };
  });

  // Progress update handler
  function handleAddProgressUpdate(newPercentage, updateText) {
    const newUpdate = {
      id: `up-${Date.now()}`,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }) + " · Just now",
      progress: newPercentage,
      text: updateText,
    };

    setOrder((prev) => ({
      ...prev,
      progress: newPercentage,
      updates: [newUpdate, ...prev.updates],
    }));
  }

  // Delivery handler
  function handleDeliverWork(deliveryPayload) {
    setOrder((prev) => ({
      ...prev,
      status: "Delivered",
      progress: 100,
      timeline: prev.timeline.map((t) =>
        t.step === 4
          ? { ...t, completed: true, current: true, timestamp: "Just now" }
          : t.step === 3
          ? { ...t, current: false }
          : t
      ),
    }));
  }

  // Revision submit handler
  function handleSubmitRevision(revisionPayload) {
    setOrder((prev) => ({
      ...prev,
      status: "Delivered",
      timeline: prev.timeline.map((t) =>
        t.step === 4
          ? { ...t, completed: true, current: true, timestamp: "Revision delivered" }
          : t
      ),
    }));
  }

  // Message handler
  function handleSendMessage(newMsg) {
    setOrder((prev) => ({
      ...prev,
      messages: [...prev.messages, newMsg],
    }));
  }

  // Accept / Reject
  function handleAcceptOrder() {
    setOrder((prev) => ({
      ...prev,
      status: "In Progress",
      timeline: prev.timeline.map((t) =>
        t.step === 2
          ? { ...t, completed: true, timestamp: "Just now" }
          : t.step === 3
          ? { ...t, current: true }
          : t
      ),
    }));
    showToast("Order accepted! Timer started.", "success");
  }

  function handleRejectOrder() {
    setOrder((prev) => ({
      ...prev,
      status: "Cancelled",
    }));
    showToast("Order request declined.", "info");
  }

  // Scroll helpers
  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
        <FreelancerDashboardSidebar
          activeNav="orders"
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />
        <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
          <FreelancerDashboardHeader onOpenMobile={() => setMobileSidebarOpen(true)} />
          <main className="flex-1 p-8 max-w-md mx-auto w-full flex flex-col items-center justify-center text-center">
            <div className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Order Not Found</h3>
              <p className="text-sm text-slate-500">
                Order "{initialOrderId}" was not found or has been completed.
              </p>
              <Link
                href="/freelancer/orders"
                className="inline-flex px-4 py-2.5 bg-violet-600 text-white rounded-xl text-xs font-semibold hover:bg-violet-700 transition"
              >
                Back to Orders
              </Link>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: orders) */}
      <FreelancerDashboardSidebar
        activeNav="orders"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Order Details Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* 2. Page Header Bar */}
          <OrderHeaderBar order={order} />

          {/* 12. Contextual Order Actions & Status Switcher */}
          <OrderActionsBar
            status={order.status}
            onAcceptOrder={handleAcceptOrder}
            onRejectOrder={handleRejectOrder}
            onScrollToDelivery={() => scrollToSection("delivery-section")}
            onScrollToRevision={() => scrollToSection("revision-section")}
            onScrollToProgress={() => scrollToSection("progress-section")}
            onScrollToConversation={() => scrollToSection("conversation-section")}
            onChangeStatus={(newSt) => setOrder((prev) => ({ ...prev, status: newSt }))}
          />

          {/* 3. Order Summary Card */}
          <OrderSummaryCard order={order} />

          {/* 4. Order Progress Timeline (5 Stages) */}
          <OrderTimeline timeline={order.timeline} />

          {/* Two-Column Workspace Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Main Column (8 Cols on Desktop) */}
            <div className="lg:col-span-8 space-y-6 min-w-0">
              {/* 5. Client Requirements */}
              <OrderRequirementsCard requirements={order.requirements} />

              {/* 6. Work Progress Tracker */}
              <div id="progress-section">
                <OrderWorkProgress
                  progress={order.progress}
                  updates={order.updates}
                  onAddUpdate={handleAddProgressUpdate}
                />
              </div>

              {/* 8. Revision Requests (Show if status is Revision Requested or always accessible for demo) */}
              {(order.status === "Revision Requested" || order.revision.hasActiveRevision) && (
                <div id="revision-section">
                  <OrderRevisionRequests
                    revision={order.revision}
                    onSubmitRevision={handleSubmitRevision}
                  />
                </div>
              )}

              {/* 7. Deliver Work Section */}
              <div id="delivery-section">
                <OrderDeliverWorkCard
                  orderId={order.id}
                  clientName={order.client.name}
                  onDeliverWork={handleDeliverWork}
                />
              </div>

              {/* 11. Order Conversation */}
              <div id="conversation-section">
                <OrderConversation
                  messages={order.messages}
                  onSendMessage={handleSendMessage}
                />
              </div>
            </div>

            {/* Right Feed Column (4 Cols on Desktop) */}
            <div className="lg:col-span-4 space-y-6">
              {/* 9. Client Information Card */}
              <OrderClientCard
                client={order.client}
                onContactClient={() => scrollToSection("conversation-section")}
              />

              {/* 10. Payment and Earnings Summary */}
              <OrderPaymentSummary order={order} />
            </div>
          </div>
        </main>

        {/* Dashboard Footer */}
        <footer className="py-6 px-8 border-t border-slate-200/80 bg-white/70 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 GigMarket Inc. Freelancer Specialist Portal &amp; Smart Escrow Ledger.</span>
          <div className="flex items-center gap-4">
            <span>Guaranteed Milestones</span>
            <span>·</span>
            <span>Automated Payouts</span>
            <span>·</span>
            <span>Seller Protection</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
