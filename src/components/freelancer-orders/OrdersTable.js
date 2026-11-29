"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  MoreVertical,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  Send,
  MessageSquare,
  FileText,
  TrendingUp,
  AlertCircle,
  Check,
  X,
  ExternalLink,
  Download,
} from "lucide-react";
import { ORDER_STATUS_CONFIG } from "./ordersData";

export default function OrdersTable({
  orders = [],
  onAcceptOrder,
  onRejectOrder,
  onUpdateProgress,
  onDeliverWork,
  onViewRequirements,
  onViewDelivery,
  onViewOrderDetails,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);

  // Close menus on click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggleMenu(id, e) {
    e.stopPropagation();
    setOpenMenuId((prev) => (prev === id ? null : id));
  }

  function renderStatusBadge(status) {
    const config = ORDER_STATUS_CONFIG[status] || ORDER_STATUS_CONFIG["In Progress"];

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${config.bg} ${config.text} ${config.border}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
        <span>{config.label}</span>
      </span>
    );
  }

  return (
    <div
      ref={menuRef}
      className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-sans">
            <tr>
              <th className="py-3.5 pl-6 pr-3">Order ID</th>
              <th className="py-3.5 px-4">Gig &amp; Service</th>
              <th className="py-3.5 px-4">Client</th>
              <th className="py-3.5 px-3">Package</th>
              <th className="py-3.5 px-3">Order Date</th>
              <th className="py-3.5 px-3">Delivery Deadline</th>
              <th className="py-3.5 px-4">Amount</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 pl-3 pr-6 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => {
              const isMenuOpen = openMenuId === order.id;

              return (
                <tr
                  key={order.id}
                  className="hover:bg-slate-50/60 transition-colors group"
                >
                  {/* 1. Order ID */}
                  <td className="py-4 pl-6 pr-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onViewOrderDetails(order)}
                      className="font-mono font-bold text-violet-600 hover:text-violet-800 hover:underline cursor-pointer"
                    >
                      #{order.id}
                    </button>
                  </td>

                  {/* 2. Gig Thumbnail & Title */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3 max-w-xs sm:max-w-sm">
                      <img
                        src={order.gigCover}
                        alt={order.gigTitle}
                        className="h-10 w-10 rounded-xl object-cover shrink-0 border border-slate-200 group-hover:scale-105 transition duration-200"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <span className="font-semibold text-slate-900 line-clamp-1 block leading-snug">
                          {order.gigTitle}
                        </span>
                        {/* If in progress, show progress mini-bar */}
                        {order.status === "In Progress" && (
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                style={{ width: `${order.progress}%` }}
                                className="h-full bg-violet-600 rounded-full"
                              />
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">
                              {order.progress}%
                            </span>
                          </div>
                        )}
                        {/* If delivered, show delivery status note */}
                        {order.status === "Delivered" && (
                          <span className="text-[10px] text-blue-700 font-medium block truncate mt-0.5">
                            {order.clientReviewStatus}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* 3. Client Profile Image & Name */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={order.client.avatar}
                        alt={order.client.name}
                        className="h-7 w-7 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <span className="font-medium text-slate-800 text-xs block leading-none">
                          {order.client.name}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                          {order.client.company}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 4. Selected Package */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 font-sans">
                      {order.package.split(" ")[0]}
                    </span>
                  </td>

                  {/* 5. Order Date */}
                  <td className="py-4 px-3 whitespace-nowrap text-xs text-slate-500 font-mono">
                    {order.orderDate}
                  </td>

                  {/* 6. Delivery Deadline */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold text-slate-800 font-mono block">
                        {order.deadline}
                      </span>
                      {order.status === "In Progress" && (
                        <span
                          className={`text-[10px] font-medium inline-flex items-center gap-1 ${
                            order.daysRemaining <= 3
                              ? "text-amber-700 font-bold"
                              : "text-emerald-700"
                          }`}
                        >
                          <Clock className="w-2.5 h-2.5" />
                          <span>{order.daysRemaining} days left</span>
                        </span>
                      )}
                      {order.status === "Delivered" && (
                        <span className="text-[10px] text-slate-400 font-mono">
                          Delivered {order.deliveredAt.split(" ")[0]}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 7. Amount */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="font-headline font-extrabold text-slate-900 text-sm">
                      ${order.amount}
                    </span>
                  </td>

                  {/* 8. Order Status */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    {renderStatusBadge(order.status)}
                  </td>

                  {/* 9. Action Buttons (Status-Specific) */}
                  <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap relative">
                    <div className="inline-flex items-center gap-1.5 justify-end">
                      {/* === STATUS 1: NEW REQUEST === */}
                      {order.status === "New Request" && (
                        <>
                          <button
                            type="button"
                            onClick={() => onViewRequirements(order)}
                            className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer"
                            title="View Requirements"
                          >
                            Requirements
                          </button>

                          <button
                            type="button"
                            onClick={() => onAcceptOrder(order)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-2xs transition cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Accept</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onRejectOrder(order)}
                            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                            title="Reject Request"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}

                      {/* === STATUS 2: IN PROGRESS === */}
                      {order.status === "In Progress" && (
                        <>
                          <button
                            type="button"
                            onClick={() => onDeliverWork(order)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-2xs transition cursor-pointer"
                          >
                            <Send className="w-3 h-3" />
                            <span>Deliver Work</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onUpdateProgress(order)}
                            className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer"
                            title="Update Progress"
                          >
                            Progress
                          </button>
                        </>
                      )}

                      {/* === STATUS 3: DELIVERED === */}
                      {order.status === "Delivered" && (
                        <>
                          <button
                            type="button"
                            onClick={() => onViewDelivery(order)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Delivery</span>
                          </button>
                        </>
                      )}

                      {/* === STATUS 4: COMPLETED === */}
                      {order.status === "Completed" && (
                        <button
                          type="button"
                          onClick={() => onViewDelivery(order)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-slate-400" />
                          <span>View Work</span>
                        </button>
                      )}

                      {/* Contextual More Dropdown Trigger */}
                      <button
                        type="button"
                        onClick={(e) => toggleMenu(order.id, e)}
                        className={`p-1.5 rounded-xl transition cursor-pointer ${
                          isMenuOpen
                            ? "bg-violet-100 text-violet-700"
                            : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                        }`}
                        aria-label="More actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Popover Menu for Additional Actions */}
                    {isMenuOpen && (
                      <div className="absolute right-6 top-12 w-48 rounded-2xl bg-white border border-slate-200 shadow-xl p-1.5 z-40 text-left animate-in fade-in zoom-in-95 duration-150">
                        {/* View Order Details */}
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            onViewOrderDetails(order);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-slate-400" />
                          <span>View Order Details</span>
                        </button>

                        {/* View Requirements */}
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            onViewRequirements(order);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
                          <span>View Requirements</span>
                        </button>

                        {/* Send Message */}
                        <Link
                          href="/messages"
                          onClick={() => setOpenMenuId(null)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                          <span>Send Message</span>
                        </Link>

                        {/* View Delivery if Delivered or Completed */}
                        {(order.status === "Delivered" || order.status === "Completed") && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onViewDelivery(order);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-blue-700 hover:bg-blue-50 transition cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5 text-blue-500" />
                            <span>View Delivery Submission</span>
                          </button>
                        )}
                      </div>
                    )}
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
