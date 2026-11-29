"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight, Copy, Check, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";

export default function OrderHeaderBar({ order }) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  function handleCopyId() {
    navigator.clipboard?.writeText(order.id);
    setCopied(true);
    showToast(`Order ID #${order.id} copied to clipboard!`, "info");
    setTimeout(() => setCopied(false), 2000);
  }

  function getStatusStyle(status) {
    switch (status) {
      case "New Request":
        return "bg-amber-50 text-amber-800 border-amber-200 dot-amber";
      case "In Progress":
        return "bg-violet-50 text-violet-700 border-violet-200 dot-violet";
      case "Delivered":
        return "bg-blue-50 text-blue-700 border-blue-200 dot-blue";
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 dot-emerald";
      case "Revision Requested":
        return "bg-orange-50 text-orange-800 border-orange-200 dot-orange";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200 dot-slate";
    }
  }

  return (
    <div className="space-y-3 pb-2 border-b border-slate-100">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-400 font-sans">
        <Link
          href="/dashboard/freelancer"
          className="hover:text-slate-800 transition"
        >
          Dashboard
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <Link
          href="/dashboard/freelancer/orders"
          className="hover:text-slate-800 transition"
        >
          Orders
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="font-semibold text-slate-700">Order Details</span>
      </nav>

      {/* Title & Actions Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard/freelancer/orders"
            className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition cursor-pointer shadow-2xs"
            title="Back to Orders"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Order Details
              </h1>

              {/* Order ID Pill */}
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-mono font-bold text-slate-700 transition cursor-pointer"
                title="Click to copy Order ID"
              >
                <span>#{order.id}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>

              {/* Status Badge */}
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(
                  order.status
                )}`}
              >
                <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                <span>{order.status}</span>
              </span>
            </div>

            <p className="font-sans text-xs text-slate-500 mt-1">
              Placed on {order.orderDate} · Standard Milestone Escrow
            </p>
          </div>
        </div>

        {/* Right Button */}
        <div className="shrink-0 flex items-center gap-2">
          <Link
            href="/dashboard/freelancer/orders"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Orders</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
