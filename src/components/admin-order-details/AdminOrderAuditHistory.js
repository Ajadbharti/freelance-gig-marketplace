"use client";

import { useState } from "react";
import {
  Clock,
  CreditCard,
  Filter,
  History,
  Lock,
  Search,
  Shield,
  ShieldAlert,
  Sparkles,
  User,
} from "lucide-react";

export default function AdminOrderAuditHistory({ order }) {
  const [filterCategory, setFilterCategory] = useState("all"); // 'all' | 'admin' | 'financial' | 'order'
  const [searchFilter, setSearchFilter] = useState("");

  const auditLogs = order.auditHistory || [];

  const filteredLogs = auditLogs.filter((log) => {
    if (filterCategory !== "all" && log.category !== filterCategory) {
      return false;
    }
    if (searchFilter) {
      const q = searchFilter.toLowerCase();
      return (
        log.action.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q) ||
        log.actor.toLowerCase().includes(q)
      );
    }
    return true;
  });

  function getCategoryBadge(cat) {
    switch (cat) {
      case "admin":
        return "bg-violet-50 text-violet-700 border-violet-200";
      case "financial":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "order":
      default:
        return "bg-blue-50 text-blue-700 border-blue-200";
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <History className="w-4 h-4 text-violet-600" />
            <span>Complete Order Audit Log & Activity History</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Cryptographically timestamped record of administrative interventions, escrow events, and milestone updates.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto bg-slate-100 p-1 rounded-xl">
          {[
            { id: "all", label: "All Logs" },
            { id: "admin", label: "Admin Actions" },
            { id: "financial", label: "Financial / Escrow" },
            { id: "order", label: "Order Milestones" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                filterCategory === cat.id
                  ? "bg-white text-violet-700 shadow-2xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Audit Log Entries List */}
      <div className="space-y-3">
        {filteredLogs.length > 0 ? (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition space-y-1.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getCategoryBadge(
                      log.category
                    )}`}
                  >
                    {log.category}
                  </span>
                  <span className="font-bold text-slate-900 text-xs">
                    {log.action}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                  <span>{log.timestamp}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {log.details}
              </p>

              <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                <span className="flex items-center gap-1 text-slate-700 font-semibold">
                  <User className="w-3 h-3 text-slate-400" />
                  {log.actor} ({log.actorRole})
                </span>
                <span className="font-mono text-[10px]">
                  Origin: {log.ip}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-xs text-slate-400 italic">
            No audit records found matching selected filter.
          </div>
        )}
      </div>
    </div>
  );
}
