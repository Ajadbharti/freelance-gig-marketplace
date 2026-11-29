"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  Edit3,
  FileText,
  History,
  MessageSquare,
  MoreVertical,
  Printer,
  ShieldAlert,
  Sparkles,
  XCircle,
} from "lucide-react";

export default function AdminOrderHeader({
  order,
  onOpenStatusModal,
  onOpenCancelModal,
  onOpenPaymentModal,
  onOpenConversationModal,
  onOpenAuditModal,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopyId = () => {
    navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const canCancel = order.status !== "Completed" && order.status !== "Cancelled";
  const canUpdate = order.status !== "Completed" && order.status !== "Cancelled";

  function renderStatusBadge(status) {
    switch (status) {
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            Pending Acceptance
          </span>
        );
      case "In Progress":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            In Progress
          </span>
        );
      case "Delivered":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Work Delivered
          </span>
        );
      case "Revision Requested":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            Revision Requested
          </span>
        );
      case "Completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Completed
          </span>
        );
      case "Cancelled":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 shadow-2xs">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            Cancelled & Refunded
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
            {status}
          </span>
        );
    }
  }

  return (
    <div className="space-y-3 pb-4 border-b border-slate-200/80">
      {/* Top Breadcrumb & Back Link */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-violet-700 transition group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Orders Management</span>
        </Link>

        {/* Quick ID Badge with Copy */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 hidden sm:inline">Transaction Reference:</span>
          <div className="inline-flex items-center gap-1.5 bg-slate-100/80 px-2.5 py-1 rounded-lg border border-slate-200 font-mono text-xs font-bold text-slate-800">
            <span>#{order.id}</span>
            <button
              type="button"
              onClick={handleCopyId}
              className="text-slate-400 hover:text-violet-700 transition cursor-pointer p-0.5"
              title="Copy Order ID"
            >
              {copied ? (
                <Check className="w-3 h-3 text-emerald-600" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
              Order Details
            </h1>
            {renderStatusBadge(order.status)}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Created on <strong>{order.dates.orderDate}</strong>
            </span>
            <span>•</span>
            <span>
              Target Delivery: <strong>{order.dates.deliveryDate}</strong>
            </span>
            <span>•</span>
            <span className="text-violet-700 font-semibold">
              Category: {order.gig.category}
            </span>
          </div>
        </div>

        {/* Action Controls & More Actions Menu */}
        <div className="flex items-center gap-2.5 shrink-0 relative" ref={menuRef}>
          {/* Quick Primary Action: Update Status */}
          <button
            type="button"
            disabled={!canUpdate}
            onClick={onOpenStatusModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold shadow-xs shadow-violet-500/20 transition cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Update Status</span>
          </button>

          {/* More Actions Dropdown Toggle */}
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition shadow-2xs cursor-pointer"
            title="More administrative actions"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {/* More Actions Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-60 rounded-2xl bg-white shadow-xl border border-slate-200/90 py-1.5 z-40 animate-in fade-in zoom-in-95 duration-150 text-left">
              <div className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                Administrative Actions
              </div>

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  onOpenConversationModal();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>View Full Conversation</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  onOpenPaymentModal();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                <span>View Payment Ledger</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  onOpenAuditModal();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <History className="w-3.5 h-3.5 text-indigo-600" />
                <span>View Full Audit History</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  window.print();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span>Print Order Summary</span>
              </button>

              <div className="my-1 border-t border-slate-100" />

              {/* Cancel Order Action */}
              <button
                type="button"
                disabled={!canCancel}
                onClick={() => {
                  setDropdownOpen(false);
                  onOpenCancelModal();
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <XCircle className="w-3.5 h-3.5 text-rose-500" />
                <span>Cancel Order & Refund</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
