"use client";

import { useState, useRef, useEffect } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  DollarSign,
  Edit3,
  ExternalLink,
  Eye,
  MessageSquare,
  MoreVertical,
  RotateCcw,
  ShieldAlert,
  ShoppingBag,
  Star,
  User,
  XCircle,
} from "lucide-react";

export default function AdminOrdersTable({
  orders,
  onSelectOrder,
  onViewClientProfile,
  onViewFreelancerProfile,
  onViewPaymentDetails,
  onViewConversation,
  onUpdateOrderStatus,
  onCancelOrder,
}) {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopyId = (e, orderId) => {
    e.stopPropagation();
    navigator.clipboard.writeText(orderId);
    setCopiedId(orderId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  function getStatusBadge(status) {
    switch (status) {
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Pending
          </span>
        );
      case "In Progress":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            In Progress
          </span>
        );
      case "Delivered":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Delivered
          </span>
        );
      case "Revision Requested":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            Revision
          </span>
        );
      case "Completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Completed
          </span>
        );
      case "Cancelled":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/60">
            <XCircle className="w-3 h-3 text-rose-600" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
            {status}
          </span>
        );
    }
  }

  function getPackageBadge(pkgName) {
    switch (pkgName) {
      case "Premium":
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Premium
          </span>
        );
      case "Standard":
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-violet-50 text-violet-700 border border-violet-100">
            Standard
          </span>
        );
      case "Basic":
      default:
        return (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
            Basic
          </span>
        );
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          {/* Table Header */}
          <thead className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold text-slate-600 uppercase tracking-wider select-none">
            <tr>
              <th className="py-3.5 px-4 sm:px-5">Order ID</th>
              <th className="py-3.5 px-4 min-w-[220px]">Gig Listing</th>
              <th className="py-3.5 px-4">Client</th>
              <th className="py-3.5 px-4">Freelancer</th>
              <th className="py-3.5 px-3 text-center">Package</th>
              <th className="py-3.5 px-4">Amount</th>
              <th className="py-3.5 px-3">Order Date</th>
              <th className="py-3.5 px-4">Delivery Date</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => {
              const isDropdownOpen = openDropdownId === order.id;
              const canCancel = order.status !== "Completed" && order.status !== "Cancelled";
              const canUpdateStatus = order.status !== "Completed" && order.status !== "Cancelled";

              return (
                <tr
                  key={order.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* 1. Order ID */}
                  <td className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order)}
                        className="font-mono text-xs font-bold text-violet-700 hover:text-violet-900 bg-violet-50 hover:bg-violet-100 px-2.5 py-1 rounded-lg border border-violet-200/60 transition cursor-pointer"
                        title="View order details"
                      >
                        #{order.id}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleCopyId(e, order.id)}
                        className="text-slate-400 hover:text-slate-600 transition p-1 rounded-md hover:bg-slate-100"
                        title="Copy Order ID"
                      >
                        {copiedId === order.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </td>

                  {/* 2. Gig */}
                  <td className="py-3.5 px-4 min-w-[220px]">
                    <div className="flex items-center gap-3">
                      <img
                        src={order.gig.thumbnail}
                        alt={order.gig.title}
                        className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-2xs shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onSelectOrder(order)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition text-xs line-clamp-1 text-left cursor-pointer"
                          title={order.gig.title}
                        >
                          {order.gig.title}
                        </button>
                        <span className="text-[10px] text-slate-500 font-medium">
                          {order.gig.category}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 3. Client */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={order.client.avatar}
                        alt={order.client.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewClientProfile(order.client)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition text-xs truncate block text-left cursor-pointer"
                        >
                          {order.client.name}
                        </button>
                        <span className="text-[10px] text-slate-400 truncate block">
                          {order.client.company || order.client.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 4. Freelancer */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={order.freelancer.avatar}
                        alt={order.freelancer.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewFreelancerProfile(order.freelancer)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition text-xs truncate block text-left cursor-pointer"
                        >
                          {order.freelancer.name}
                        </button>
                        <div className="flex items-center gap-1 text-[10px] text-slate-500">
                          <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                          <span className="font-bold text-slate-700">{order.freelancer.rating}</span>
                          <span className="text-slate-400">({order.freelancer.reviewsCount})</span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* 5. Package */}
                  <td className="py-3.5 px-3 text-center whitespace-nowrap">
                    {getPackageBadge(order.package.name)}
                  </td>

                  {/* 6. Order Amount */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="font-black text-slate-900 text-xs sm:text-sm font-headline">
                      ${order.financials.orderAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </div>
                    <span
                      className={`text-[9px] font-bold uppercase tracking-wider ${
                        order.financials.paymentStatus === "Released"
                          ? "text-emerald-600"
                          : order.financials.paymentStatus === "Refunded"
                          ? "text-rose-600"
                          : "text-amber-600"
                      }`}
                    >
                      {order.financials.paymentStatus}
                    </span>
                  </td>

                  {/* 7. Order Date */}
                  <td className="py-3.5 px-3 whitespace-nowrap text-xs text-slate-600">
                    {order.dates.orderDate}
                  </td>

                  {/* 8. Delivery Date */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="text-xs text-slate-800 font-semibold">
                      {order.dates.deliveryDate}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {order.dates.deliveryStatusText}
                    </span>
                  </td>

                  {/* 9. Order Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getStatusBadge(order.status)}
                  </td>

                  {/* 10. Actions */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1 relative">
                      {/* Direct Details Button */}
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-violet-700 hover:bg-violet-50 transition cursor-pointer"
                        title="View Full Order Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* 3-Dots Dropdown Toggle */}
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdownId(isDropdownOpen ? null : order.id)
                        }
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                        title="More actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {isDropdownOpen && (
                        <div
                          ref={dropdownRef}
                          className="absolute right-0 top-full mt-1 w-56 rounded-2xl bg-white shadow-xl border border-slate-200/90 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150 text-left"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onSelectOrder(order);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-violet-600" />
                            <span>View Order Details</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewClientProfile(order.client);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <User className="w-3.5 h-3.5 text-slate-500" />
                            <span>View Client Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewFreelancerProfile(order.freelancer);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <Star className="w-3.5 h-3.5 text-amber-500" />
                            <span>View Freelancer Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewPaymentDetails(order);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <CreditCard className="w-3.5 h-3.5 text-blue-500" />
                            <span>View Payment Details</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewConversation(order);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                            <span>View Conversation</span>
                          </button>

                          <div className="my-1 border-t border-slate-100" />

                          {/* Update Order Status */}
                          <button
                            type="button"
                            disabled={!canUpdateStatus}
                            onClick={() => {
                              setOpenDropdownId(null);
                              onUpdateOrderStatus(order);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-violet-500" />
                            <span>Update Order Status</span>
                          </button>

                          {/* Cancel Order */}
                          <button
                            type="button"
                            disabled={!canCancel}
                            onClick={() => {
                              setOpenDropdownId(null);
                              onCancelOrder(order);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5 text-rose-500" />
                            <span>Cancel Order</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
