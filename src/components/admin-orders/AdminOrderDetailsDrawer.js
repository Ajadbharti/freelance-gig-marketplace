"use client";

import { useState, useEffect } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  DollarSign,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  Lock,
  MessageSquare,
  Package,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  User,
  X,
  XCircle,
} from "lucide-react";

export default function AdminOrderDetailsDrawer({
  order,
  isOpen,
  onClose,
  onViewClientProfile,
  onViewFreelancerProfile,
  onViewPaymentDetails,
  onViewConversation,
  onUpdateStatus,
  onCancelOrder,
}) {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'requirements' | 'delivery' | 'financials'
  const [copiedId, setCopiedId] = useState(false);

  // Close on ESC
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !order) return null;

  const canCancel = order.status !== "Completed" && order.status !== "Cancelled";
  const canUpdate = order.status !== "Completed" && order.status !== "Cancelled";

  const handleCopyId = () => {
    navigator.clipboard.writeText(order.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <aside className="w-screen max-w-xl sm:max-w-2xl bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-200/90 flex items-center justify-between bg-slate-50/70 shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-lg flex items-center gap-1.5">
                  #{order.id}
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="text-violet-500 hover:text-violet-800 transition"
                    title="Copy Order ID"
                  >
                    {copiedId ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </span>

                {/* Status Badge */}
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    order.status === "Completed"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : order.status === "In Progress"
                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                      : order.status === "Delivered"
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                      : order.status === "Revision Requested"
                      ? "bg-purple-50 text-purple-700 border border-purple-200"
                      : order.status === "Cancelled"
                      ? "bg-rose-50 text-rose-700 border border-rose-200"
                      : "bg-amber-50 text-amber-800 border border-amber-200"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      order.status === "Completed"
                        ? "bg-emerald-500"
                        : order.status === "Cancelled"
                        ? "bg-rose-500"
                        : "bg-amber-500 animate-pulse"
                    }`}
                  />
                  {order.status}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 font-headline line-clamp-1">
                {order.gig.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition cursor-pointer"
              title="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Tabs */}
          <div className="flex items-center gap-1 border-b border-slate-200/90 px-6 bg-slate-50/40 shrink-0 overflow-x-auto scrollbar-none">
            {[
              { id: "overview", label: "Overview & Timeline" },
              { id: "requirements", label: "Requirements" },
              {
                id: "delivery",
                label: `Delivery & Revisions (${order.revisions.count})`,
              },
              { id: "financials", label: "Financials & Escrow" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-3 text-xs font-bold transition-all border-b-2 whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? "border-violet-600 text-violet-700"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Drawer Body Scrollable */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* TAB 1: OVERVIEW & TIMELINE */}
            {activeTab === "overview" && (
              <div className="space-y-6 animate-in fade-in duration-150">
                {/* Gig Banner Summary */}
                <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/90 items-center">
                  <img
                    src={order.gig.thumbnail}
                    alt={order.gig.title}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 shadow-xs shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold text-violet-700 uppercase tracking-wider bg-violet-50 px-2 py-0.5 rounded-md border border-violet-100">
                      {order.gig.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm mt-1 line-clamp-1">
                      {order.gig.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                      <span>Package: <strong className="text-slate-800">{order.package.name}</strong></span>
                      <span>•</span>
                      <span>Delivery Time: <strong className="text-slate-800">{order.package.deliveryTimeDays} days</strong></span>
                    </div>
                  </div>
                </div>

                {/* Client & Freelancer Two-Column Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Client Card */}
                  <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Client Information
                      </span>
                      <button
                        type="button"
                        onClick={() => onViewClientProfile(order.client)}
                        className="text-violet-600 hover:text-violet-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        Profile
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <img
                        src={order.client.avatar}
                        alt={order.client.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 text-xs truncate">
                          {order.client.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {order.client.company || order.client.country}
                        </div>
                        <span className="text-[10px] text-slate-400">
                          {order.client.totalOrdersCount} marketplace orders
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Freelancer Card */}
                  <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Freelancer Specialist
                      </span>
                      <button
                        type="button"
                        onClick={() => onViewFreelancerProfile(order.freelancer)}
                        className="text-violet-600 hover:text-violet-800 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        Profile
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <img
                        src={order.freelancer.avatar}
                        alt={order.freelancer.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 text-xs truncate">
                          {order.freelancer.name}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-slate-700">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="font-bold">{order.freelancer.rating}</span>
                          <span className="text-slate-400">({order.freelancer.reviewsCount})</span>
                        </div>
                        <span className="text-[10px] text-violet-700 font-semibold">
                          {order.freelancer.level}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Metrics Quick Ribbon */}
                <div className="grid grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                      Order Amount
                    </span>
                    <div className="text-base font-black text-slate-900 mt-0.5">
                      ${order.financials.orderAmount.toFixed(2)}
                    </div>
                  </div>
                  <div className="border-x border-slate-200">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                      Order Date
                    </span>
                    <div className="text-xs font-bold text-slate-800 mt-1">
                      {order.dates.orderDate}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                      Due Delivery
                    </span>
                    <div className="text-xs font-bold text-slate-800 mt-1">
                      {order.dates.deliveryDate}
                    </div>
                  </div>
                </div>

                {/* Order Status Timeline */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-violet-600" />
                    <span>Order Progress Milestones</span>
                  </h4>

                  <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                    {order.timeline.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3.5 relative pl-2">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 border-2 ${
                            step.completed
                              ? "bg-violet-600 border-violet-600 text-white"
                              : "bg-white border-slate-300"
                          }`}
                        >
                          {step.completed && <Check className="w-2.5 h-2.5" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <h5 className="font-bold text-xs text-slate-900">
                              {step.title}
                            </h5>
                            <span className="text-[10px] text-slate-400">
                              {step.date}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5">
                            {step.note}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: REQUIREMENTS */}
            {activeTab === "requirements" && (
              <div className="space-y-5 animate-in fade-in duration-150">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Client's Submitted Brief
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {order.requirements.brief}
                  </p>
                </div>

                {/* Attachments */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Requirement Attachments ({order.requirements.attachments?.length || 0})
                  </h4>

                  {order.requirements.attachments && order.requirements.attachments.length > 0 ? (
                    <div className="space-y-2">
                      {order.requirements.attachments.map((file, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-700 flex items-center justify-center shrink-0">
                              <FileText className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 truncate">
                                {file.name}
                              </div>
                              <span className="text-[10px] text-slate-400">
                                {file.size}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => alert(`Downloading ${file.name}...`)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                            title="Download file"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">
                      No attachments were submitted for this order.
                    </p>
                  )}
                </div>

                {/* Package Features List */}
                <div className="p-4 rounded-2xl border border-slate-200 bg-white space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Included Package Deliverables ({order.package.name})
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {order.package.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 3: DELIVERY & REVISIONS */}
            {activeTab === "delivery" && (
              <div className="space-y-5 animate-in fade-in duration-150">
                {/* Current Delivery Status */}
                {order.delivery.deliveredAt ? (
                  <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
                        <Package className="w-4 h-4 text-indigo-600" />
                        Delivered Files & Message
                      </span>
                      <span className="text-[10px] text-indigo-700 font-semibold">
                        {order.delivery.deliveredAt}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-indigo-100/70">
                      "{order.delivery.message}"
                    </p>

                    {/* Delivered Files */}
                    {order.delivery.files.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <span className="text-[11px] font-bold text-slate-600 uppercase">
                          Delivered Deliverables:
                        </span>
                        {order.delivery.files.map((file, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200 text-xs"
                          >
                            <span className="font-semibold text-slate-800 truncate mr-2">
                              {file.name} ({file.size})
                            </span>
                            <button
                              type="button"
                              onClick={() => alert(`Downloading delivery: ${file.name}`)}
                              className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 hover:bg-violet-100 text-[11px] font-bold transition cursor-pointer flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" />
                              Download
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-1">
                    <Clock className="w-8 h-8 text-slate-400 mx-auto mb-1" />
                    <h5 className="font-bold text-xs text-slate-800">
                      Work Not Yet Delivered
                    </h5>
                    <p className="text-[11px] text-slate-500 max-w-xs mx-auto">
                      Freelancer is currently working on the project. Estimated delivery target: {order.dates.deliveryDate}.
                    </p>
                  </div>
                )}

                {/* Revision History */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Revision Requests ({order.revisions.count})
                  </h4>

                  {order.revisions.count > 0 ? (
                    <div className="space-y-2.5">
                      {order.revisions.history.map((rev, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl border border-purple-200 bg-purple-50/40 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between text-[11px] font-bold text-purple-900">
                            <span>Revision #{idx + 1}</span>
                            <span className="font-normal text-purple-700">
                              {rev.requestedAt}
                            </span>
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            {rev.reason}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">
                      No revisions have been requested for this order.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: FINANCIALS & ESCROW */}
            {activeTab === "financials" && (
              <div className="space-y-5 animate-in fade-in duration-150">
                {/* Escrow Status Ribbon */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-900 to-indigo-900 text-white shadow-md flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-violet-200 uppercase font-bold tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      GigMarket Escrow Vault
                    </span>
                    <div className="text-xl font-black font-headline">
                      ${order.financials.orderAmount.toFixed(2)}
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      order.financials.paymentStatus === "Released"
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
                        : order.financials.paymentStatus === "Refunded"
                        ? "bg-rose-500/20 text-rose-300 border-rose-400/40"
                        : "bg-amber-500/20 text-amber-300 border-amber-400/40"
                    }`}
                  >
                    {order.financials.paymentStatus}
                  </span>
                </div>

                {/* Financial Breakdown Table */}
                <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden text-xs">
                  <div className="p-4 border-b border-slate-100 bg-slate-50/60 font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                    Revenue & Commission Breakdown
                  </div>
                  <div className="p-4 space-y-2.5">
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Total Client Charge:</span>
                      <strong className="text-slate-900">
                        ${order.financials.orderAmount.toFixed(2)}
                      </strong>
                    </div>
                    <div className="flex justify-between items-center text-slate-600">
                      <span className="flex items-center gap-1.5">
                        Platform Fee (10%):
                        <span className="text-[10px] text-slate-400">Standard rate</span>
                      </span>
                      <span className="font-semibold text-emerald-700">
                        +${order.financials.platformFee.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-slate-600 pt-2 border-t border-slate-100">
                      <span>Freelancer Net Payout (90%):</span>
                      <strong className="text-slate-900 text-sm">
                        ${order.financials.freelancerEarnings.toFixed(2)}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Transaction & Payment Metadata */}
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-2 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Payment Gateway:</span>
                    <strong className="text-slate-800">{order.financials.paymentMethod}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Transaction ID:</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {order.financials.transactionId}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-4 sm:p-5 border-t border-slate-200/90 bg-slate-50/80 shrink-0 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewConversation(order);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-white text-slate-700 text-xs font-bold shadow-2xs transition cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>View Messages</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewPaymentDetails(order);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-white text-slate-700 text-xs font-bold shadow-2xs transition cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                <span>Payment Details</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={!canUpdate}
                onClick={() => {
                  onClose();
                  onUpdateStatus(order);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold shadow-xs shadow-violet-500/20 transition cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Update Status</span>
              </button>

              <button
                type="button"
                disabled={!canCancel}
                onClick={() => {
                  onClose();
                  onCancelOrder(order);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100/70 disabled:opacity-40 disabled:cursor-not-allowed text-rose-700 text-xs font-bold transition cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5 text-rose-600" />
                <span>Cancel Order</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
