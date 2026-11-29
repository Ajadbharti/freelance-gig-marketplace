"use client";

import Image from "next/image";
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Eye,
  Sliders,
  Users,
  Package,
  Layers,
  Star,
  ShoppingBag,
  Lock,
} from "lucide-react";

export default function AdminLogsTable({
  logs = [],
  onSelectLog,
  selectedLogId = null,
}) {
  function getActionBadge(action, isSecuritySensitive, result) {
    if (result === "Failed") {
      return "bg-rose-50 text-rose-800 border-rose-200";
    }
    if (isSecuritySensitive) {
      return "bg-amber-50 text-amber-800 border-amber-200";
    }
    if (action.includes("Suspended") || action.includes("Rejected") || action.includes("Hidden")) {
      return "bg-rose-50 text-rose-700 border-rose-200";
    }
    if (action.includes("Approved") || action.includes("Reactivated")) {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
    return "bg-violet-50 text-violet-800 border-violet-200";
  }

  function getResourceBadge(resource) {
    switch (resource) {
      case "User":
      case "Freelancer":
      case "Client":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Gig":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Order":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Category":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "Review":
        return "bg-yellow-50 text-yellow-800 border-yellow-200";
      case "Settings":
      case "Security":
        return "bg-slate-100 text-slate-800 border-slate-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <th className="py-3.5 pl-6 pr-3">Timestamp</th>
              <th className="py-3.5 px-3">Admin</th>
              <th className="py-3.5 px-3">Action</th>
              <th className="py-3.5 px-3">Target Resource</th>
              <th className="py-3.5 px-3">Target ID</th>
              <th className="py-3.5 px-3">Description</th>
              <th className="py-3.5 px-3 text-center">Result</th>
              <th className="py-3.5 px-3">IP Address</th>
              <th className="py-3.5 pr-6 pl-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logs.map((log) => {
              const isSelected = selectedLogId === log.id;
              const isFailed = log.result === "Failed";

              return (
                <tr
                  key={log.id}
                  onClick={() => onSelectLog(log)}
                  className={`transition-colors cursor-pointer group ${
                    isSelected
                      ? "bg-violet-50/70"
                      : isFailed
                      ? "bg-rose-50/30 hover:bg-rose-50/50"
                      : log.isSecuritySensitive
                      ? "bg-amber-50/20 hover:bg-amber-50/40"
                      : "hover:bg-slate-50/70"
                  }`}
                >
                  {/* Timestamp */}
                  <td className="py-4 pl-6 pr-3 whitespace-nowrap">
                    <span className="font-bold text-slate-900 block font-mono text-[11px]">
                      {log.timestamp}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {log.relativeTime}
                    </span>
                  </td>

                  {/* Admin Info */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      {log.admin.avatar ? (
                        <div className="relative w-7 h-7 rounded-full overflow-hidden shrink-0 border border-slate-200">
                          <Image
                            src={log.admin.avatar}
                            alt={log.admin.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0">
                          {log.admin.name.charAt(0)}
                        </div>
                      )}
                      <div>
                        <span className="font-bold text-slate-900 block text-xs">
                          {log.admin.name}
                        </span>
                        <span className="text-[10px] text-slate-400 block truncate max-w-[120px]">
                          {log.admin.role}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Action Badge */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${getActionBadge(
                          log.action,
                          log.isSecuritySensitive,
                          log.result
                        )}`}
                      >
                        {log.isSecuritySensitive && (
                          <ShieldAlert className="w-3 h-3 shrink-0 text-amber-600" />
                        )}
                        <span>{log.action}</span>
                      </span>
                    </div>
                  </td>

                  {/* Target Resource */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-bold border ${getResourceBadge(
                        log.targetResource
                      )}`}
                    >
                      {log.targetResource}
                    </span>
                  </td>

                  {/* Target ID */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                      {log.targetId}
                    </span>
                  </td>

                  {/* Description */}
                  <td className="py-4 px-3 max-w-xs">
                    <span className="text-xs text-slate-600 line-clamp-1 group-hover:text-slate-900 transition">
                      {log.description}
                    </span>
                  </td>

                  {/* Result */}
                  <td className="py-4 px-3 text-center whitespace-nowrap">
                    {log.result === "Success" ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Success
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                        <XCircle className="w-3 h-3 text-rose-600" />
                        Failed
                      </span>
                    )}
                  </td>

                  {/* IP Address */}
                  <td className="py-4 px-3 whitespace-nowrap font-mono text-[11px] text-slate-500">
                    <div>{log.ipAddress}</div>
                    <span className="text-[10px] text-slate-400 font-sans">
                      {log.location}
                    </span>
                  </td>

                  {/* Details Button */}
                  <td className="py-4 pr-6 pl-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectLog(log);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-violet-50 text-violet-700 hover:bg-violet-100 text-xs font-bold transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>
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
