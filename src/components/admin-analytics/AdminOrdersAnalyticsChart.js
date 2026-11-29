"use client";

import { useState } from "react";
import { BarChart3, ShoppingBag, CheckCircle2, Clock, Truck, Check, XCircle } from "lucide-react";
import { ORDERS_BY_STATUS_DATA } from "./analyticsData";

export default function AdminOrdersAnalyticsChart() {
  const [hoveredStatus, setHoveredStatus] = useState(null);

  const totalOrders = ORDERS_BY_STATUS_DATA.reduce((sum, item) => sum + item.count, 0);
  const maxCount = Math.max(...ORDERS_BY_STATUS_DATA.map((d) => d.count), 100);

  function getStatusIcon(status) {
    switch (status) {
      case "Completed":
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />;
      case "In Progress":
        return <Clock className="w-3.5 h-3.5 text-blue-600" />;
      case "Delivered":
        return <Truck className="w-3.5 h-3.5 text-indigo-600" />;
      case "Pending":
        return <Clock className="w-3.5 h-3.5 text-amber-600" />;
      case "Cancelled":
        return <XCircle className="w-3.5 h-3.5 text-rose-600" />;
      default:
        return <ShoppingBag className="w-3.5 h-3.5 text-slate-600" />;
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 shadow-2xs">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline">
              Orders Analytics by Status
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Distribution of orders across the platform lifecycle from escrow to completion.
          </p>
        </div>

        <div className="text-left sm:text-right">
          <span className="text-xs text-slate-400 block font-medium">Total Orders in View</span>
          <span className="text-xl font-black text-slate-900 font-headline">
            {totalOrders.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Visual Bar Chart */}
      <div className="space-y-4">
        {ORDERS_BY_STATUS_DATA.map((item) => {
          const isHovered = hoveredStatus === item.status;
          const barWidthPercent = (item.count / maxCount) * 100;

          return (
            <div
              key={item.status}
              onMouseEnter={() => setHoveredStatus(item.status)}
              onMouseLeave={() => setHoveredStatus(null)}
              className={`p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isHovered
                  ? "bg-slate-50 border-slate-300 shadow-2xs"
                  : "bg-white border-slate-100 hover:border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <div className="flex items-center gap-2">
                  <span className="p-1 rounded-lg bg-slate-50 border border-slate-200/60">
                    {getStatusIcon(item.status)}
                  </span>
                  <span className="font-bold text-slate-800">
                    {item.status}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
                    ({item.description})
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {item.amount}
                  </span>
                  <span className="font-black text-slate-900 font-headline text-sm">
                    {item.count.toLocaleString()}
                  </span>
                  <span className="w-12 text-right text-xs font-bold text-slate-600">
                    {item.percentage}%
                  </span>
                </div>
              </div>

              {/* Progress Track */}
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.color} ${
                    isHovered ? "opacity-100 brightness-105" : "opacity-90"
                  }`}
                  style={{ width: `${barWidthPercent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Summary Pill Bar */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 flex-wrap gap-2">
        <span className="font-medium text-slate-600">
          Platform Fulfillment Health:
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 text-[11px]">
            <Check className="w-3 h-3" />
            96.8% Success Rate
          </span>
          <span className="inline-flex items-center gap-1 text-rose-700 font-bold bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200 text-[11px]">
            1.8% Cancellation
          </span>
        </div>
      </div>
    </div>
  );
}
