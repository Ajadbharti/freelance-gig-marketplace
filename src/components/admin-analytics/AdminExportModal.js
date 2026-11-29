"use client";

import { useState } from "react";
import {
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
  X,
  CheckCircle2,
  Calendar,
  Building,
  Sparkles,
} from "lucide-react";

export default function AdminExportModal({
  isOpen = false,
  onClose,
  dateRangeLabel = "Last 30 Days",
  selectedCategory = "All Categories",
  selectedRole = "all",
  stats,
  kpis,
  onDownloadCsv,
}) {
  const [activeTab, setActiveTab] = useState("csv"); // 'csv' | 'pdf'

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 font-headline">
                Export Marketplace Telemetry Report
              </h2>
              <p className="text-xs text-slate-500">
                Generate downloadable reports for stakeholders, finance audits, and board decks.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Export Type Selector Tabs */}
        <div className="px-6 pt-4 pb-2 flex gap-3 border-b border-slate-100 bg-white">
          <button
            type="button"
            onClick={() => setActiveTab("csv")}
            className={`flex-1 py-3 px-4 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              activeTab === "csv"
                ? "bg-violet-50 border-violet-300 text-violet-800 shadow-2xs"
                : "bg-slate-50/60 border-slate-200 text-slate-600 hover:bg-slate-100"
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>CSV Raw Data Export</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("pdf")}
            className={`flex-1 py-3 px-4 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              activeTab === "pdf"
                ? "bg-violet-50 border-violet-300 text-violet-800 shadow-2xs"
                : "bg-slate-50/60 border-slate-200 text-slate-600 hover:bg-slate-100"
            }`}
          >
            <FileText className="w-4 h-4 text-violet-600" />
            <span>Executive PDF / Print Preview</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          {activeTab === "csv" ? (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block">
                  Export Parameters Included in CSV:
                </span>
                <ul className="space-y-1 text-slate-600 list-disc list-inside">
                  <li>Period Key Statistics (Gross Revenue, Commissions, Orders, Users, Conversion Rate)</li>
                  <li>Granular Daily & Monthly Revenue Time-Series</li>
                  <li>Order Status Lifecycle Breakdown (Completed, In Progress, Delivered, Cancelled)</li>
                  <li>Category Performance & GMV Market Share</li>
                  <li>Payment Escrow Distribution & Settlement Summary</li>
                  <li>Top Freelancers & Top Performing Gigs Records</li>
                </ul>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-violet-50/50 border border-violet-100 text-[11px] text-violet-800">
                <span className="font-semibold">Active Filter Scope:</span>
                <span className="font-bold">
                  {dateRangeLabel} • {selectedCategory} • {selectedRole === "all" ? "All Roles" : selectedRole}
                </span>
              </div>
            </div>
          ) : (
            /* PDF / Print Executive Preview */
            <div className="space-y-4 text-xs">
              <div
                id="printable-report"
                className="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-4 font-sans text-slate-800"
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-xl bg-violet-600 text-white font-black text-sm flex items-center justify-center">
                        G
                      </div>
                      <span className="font-black text-slate-900 text-base font-headline">
                        GigMarket Analytics
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Super Admin Executive Telemetry Summary
                    </span>
                  </div>
                  <div className="text-right text-[10px] text-slate-500">
                    <span className="font-bold block">Generated: Nov 28, 2026</span>
                    <span>Scope: {dateRangeLabel}</span>
                  </div>
                </div>

                {/* KPI Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 block">Total Revenue</span>
                    <span className="font-bold text-slate-900 text-sm">
                      {stats?.revenueFormatted || "$148,920.00"}
                    </span>
                    <span className="text-[9px] text-emerald-600 font-bold block">+18.4%</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 block">Total Orders</span>
                    <span className="font-bold text-slate-900 text-sm">
                      {stats?.ordersFormatted || "1,842"}
                    </span>
                    <span className="text-[9px] text-emerald-600 font-bold block">+12.6%</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 block">Registered Users</span>
                    <span className="font-bold text-slate-900 text-sm">
                      {stats?.usersFormatted || "4,920"}
                    </span>
                    <span className="text-[9px] text-emerald-600 font-bold block">+22.1%</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 block">Conversion Rate</span>
                    <span className="font-bold text-slate-900 text-sm">
                      {stats?.conversionFormatted || "3.84%"}
                    </span>
                    <span className="text-[9px] text-emerald-600 font-bold block">+0.6%</span>
                  </div>
                </div>

                <div className="p-3 bg-violet-50/50 rounded-xl border border-violet-100 text-[11px] text-slate-600 leading-relaxed">
                  <strong>Executive Summary:</strong> Marketplace transaction volume grew by +18.4% during {dateRangeLabel}, powered by high retention in Full-Stack Web Development (+24.5%) and rapid adoption of AI Agent Gigs (+42.6%). Overall order completion reached 96.8% with an escrow refund rate of 2.8%.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
          >
            Cancel
          </button>

          {activeTab === "csv" ? (
            <button
              type="button"
              onClick={() => {
                onDownloadCsv();
                onClose();
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 shadow-xs shadow-violet-500/20 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CSV Report (.csv)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                window.print();
                onClose();
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-black shadow-xs transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
