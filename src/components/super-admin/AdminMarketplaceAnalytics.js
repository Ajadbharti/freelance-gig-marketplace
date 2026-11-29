"use client";

import { useState } from "react";
import {
  BarChart3,
  Calendar,
  ChevronDown,
  DollarSign,
  LineChart,
  ShoppingBag,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { ANALYTICS_DATA } from "./adminOverviewData";

export default function AdminMarketplaceAnalytics() {
  const [timeRange, setTimeRange] = useState("Last 30 Days");
  const [activeMetric, setActiveMetric] = useState("revenue"); // 'revenue' | 'orders' | 'users'

  const currentData = ANALYTICS_DATA[timeRange] || ANALYTICS_DATA["Last 30 Days"];
  const points = currentData.chartPoints || [];

  // Find max for scaling bars
  const maxRevenue = Math.max(...points.map((p) => p.revenue), 1000);
  const maxOrders = Math.max(...points.map((p) => p.orders), 10);
  const maxUsers = Math.max(...points.map((p) => p.clients + p.freelancers), 10);

  const filterOptions = ["Last 7 Days", "Last 30 Days", "Last 90 Days", "This Year"];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-6">
      {/* Analytics Header & Time Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <LineChart className="w-5 h-5 text-violet-600" />
            <span>Marketplace Analytics & Growth Trends</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor transaction volumes, user acquisition ratios, and platform gross revenue.
          </p>
        </div>

        {/* Time Range Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/90 rounded-2xl shrink-0 self-start sm:self-center overflow-x-auto no-scrollbar">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setTimeRange(opt)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0 ${
                timeRange === opt
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Revenue Tab */}
        <div
          onClick={() => setActiveMetric("revenue")}
          className={`p-4 rounded-2xl border transition cursor-pointer ${
            activeMetric === "revenue"
              ? "bg-violet-50/70 border-violet-400 ring-2 ring-violet-500/10 shadow-2xs"
              : "bg-slate-50/50 border-slate-200 hover:bg-slate-100/60"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500">Platform Revenue</span>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              {currentData.revenueChange}
            </span>
          </div>
          <span className="text-xl sm:text-2xl font-black text-slate-900 font-headline">
            {currentData.revenue}
          </span>
          <span className="text-[11px] text-slate-400 block mt-1">
            Gross commission & withdrawal fees
          </span>
        </div>

        {/* Orders Tab */}
        <div
          onClick={() => setActiveMetric("orders")}
          className={`p-4 rounded-2xl border transition cursor-pointer ${
            activeMetric === "orders"
              ? "bg-violet-50/70 border-violet-400 ring-2 ring-violet-500/10 shadow-2xs"
              : "bg-slate-50/50 border-slate-200 hover:bg-slate-100/60"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500">Total Completed Orders</span>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              {currentData.ordersChange}
            </span>
          </div>
          <span className="text-xl sm:text-2xl font-black text-slate-900 font-headline">
            {currentData.orders}
          </span>
          <span className="text-[11px] text-slate-400 block mt-1">
            Contracts settled with escrow released
          </span>
        </div>

        {/* User Registrations Tab */}
        <div
          onClick={() => setActiveMetric("users")}
          className={`p-4 rounded-2xl border transition cursor-pointer ${
            activeMetric === "users"
              ? "bg-violet-50/70 border-violet-400 ring-2 ring-violet-500/10 shadow-2xs"
              : "bg-slate-50/50 border-slate-200 hover:bg-slate-100/60"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-slate-500">New User Registrations</span>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              {currentData.usersChange}
            </span>
          </div>
          <span className="text-xl sm:text-2xl font-black text-slate-900 font-headline">
            {currentData.newUsers}
          </span>
          <span className="text-[11px] text-slate-400 block mt-1">
            Freelancer vs Client split: 30% / 70%
          </span>
        </div>
      </div>

      {/* Interactive Visual Bar Chart */}
      <div className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider font-headline">
            {activeMetric === "revenue"
              ? "Platform Revenue Trajectory"
              : activeMetric === "orders"
              ? "Order Fulfillment Trajectory"
              : "Freelancer vs Client Acquisition Growth"}
          </span>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
            {activeMetric === "users" ? (
              <>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-violet-600" />
                  Clients
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-indigo-400" />
                  Freelancers
                </span>
              </>
            ) : (
              <span className="flex items-center gap-1.5 text-violet-700">
                <span className="w-2.5 h-2.5 rounded-sm bg-violet-600" />
                {timeRange} Totals
              </span>
            )}
          </div>
        </div>

        {/* Chart Bars */}
        <div className="grid grid-flow-col auto-cols-fr gap-3 sm:gap-6 items-end h-44 pt-6 pb-2 border-b border-slate-200">
          {points.map((pt, idx) => {
            let heightPercent = 20;
            let displayVal = "";

            if (activeMetric === "revenue") {
              heightPercent = Math.max(15, Math.round((pt.revenue / maxRevenue) * 100));
              displayVal = `$${pt.revenue >= 1000 ? (pt.revenue / 1000).toFixed(1) + "k" : pt.revenue}`;
            } else if (activeMetric === "orders") {
              heightPercent = Math.max(15, Math.round((pt.orders / maxOrders) * 100));
              displayVal = `${pt.orders}`;
            } else {
              const totalUsers = pt.clients + pt.freelancers;
              heightPercent = Math.max(15, Math.round((totalUsers / maxUsers) * 100));
              displayVal = `${totalUsers}`;
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end group">
                {/* Tooltip value */}
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-violet-900 bg-violet-100 px-1.5 py-0.5 rounded shadow-2xs whitespace-nowrap">
                  {displayVal}
                </span>

                {/* Bar */}
                <div
                  className="w-full max-w-[44px] bg-slate-200/70 rounded-t-xl overflow-hidden relative transition-all group-hover:bg-slate-300"
                  style={{ height: `${heightPercent}%` }}
                >
                  {activeMetric === "users" ? (
                    <div className="w-full h-full flex flex-col justify-end">
                      <div
                        className="w-full bg-indigo-400"
                        style={{ height: `${(pt.freelancers / (pt.clients + pt.freelancers)) * 100}%` }}
                      />
                      <div
                        className="w-full bg-violet-600"
                        style={{ height: `${(pt.clients / (pt.clients + pt.freelancers)) * 100}%` }}
                      />
                    </div>
                  ) : (
                    <div
                      className="w-full h-full bg-gradient-to-t from-violet-600 to-indigo-500 rounded-t-xl transition-all"
                    />
                  )}
                </div>

                {/* X-axis Label */}
                <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-900 transition">
                  {pt.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <span>Data refreshed every 15 minutes</span>
          <span className="font-semibold text-slate-600">Period: {timeRange}</span>
        </div>
      </div>
    </div>
  );
}
