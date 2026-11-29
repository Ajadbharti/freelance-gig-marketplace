"use client";

import Image from "next/image";
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Eye,
  Clock,
  ArrowRight,
  Globe,
  Sliders,
} from "lucide-react";

export default function AdminLogsTimeline({
  logs = [],
  onSelectLog,
  selectedLogId = null,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-6">
      <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900 font-headline">
          Chronological Audit Stream
        </h3>
        <span className="text-[11px] text-slate-400 font-medium">
          Newest actions at top
        </span>
      </div>

      <div className="relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
        {logs.map((log) => {
          const isSelected = selectedLogId === log.id;
          const isFailed = log.result === "Failed";

          return (
            <div key={log.id} className="relative group">
              {/* Timeline Node Dot */}
              <div
                className={`absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-white shadow-2xs transition-transform group-hover:scale-110 ${
                  isFailed
                    ? "bg-rose-500 ring-4 ring-rose-100"
                    : log.isSecuritySensitive
                    ? "bg-amber-500 ring-4 ring-amber-100"
                    : "bg-violet-600 ring-4 ring-violet-100"
                }`}
              >
                {isFailed ? (
                  <XCircle className="w-3.5 h-3.5" />
                ) : log.isSecuritySensitive ? (
                  <ShieldAlert className="w-3.5 h-3.5" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
              </div>

              {/* Event Card */}
              <div
                onClick={() => onSelectLog(log)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-violet-50/70 border-violet-300 ring-2 ring-violet-500/10 shadow-xs"
                    : "bg-slate-50/60 border-slate-200/80 hover:bg-white hover:border-slate-300 hover:shadow-2xs"
                }`}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-200/60">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-900 text-sm font-headline">
                      {log.action}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-slate-700">
                      {log.targetId}
                    </span>
                    {log.isSecuritySensitive && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                        Security Event
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-slate-400 shrink-0">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{log.timestamp}</span>
                    <span className="font-semibold text-slate-500">({log.relativeTime})</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-700 mt-2.5 leading-relaxed">
                  {log.description}
                </p>

                {/* Diff Preview if applicable */}
                {log.previousValue && (
                  <div className="mt-3 p-3 rounded-xl bg-white border border-slate-200/80 text-[11px] space-y-1">
                    <div className="flex items-center gap-2 text-rose-700">
                      <span className="font-bold w-16 shrink-0">Previous:</span>
                      <span className="font-mono">{log.previousValue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-700">
                      <span className="font-bold w-16 shrink-0">Updated:</span>
                      <span className="font-mono font-bold">{log.newValue}</span>
                    </div>
                  </div>
                )}

                {/* Footer Metadata */}
                <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      {log.admin.avatar ? (
                        <div className="relative w-5 h-5 rounded-full overflow-hidden shrink-0">
                          <Image
                            src={log.admin.avatar}
                            alt={log.admin.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center">
                          {log.admin.name.charAt(0)}
                        </div>
                      )}
                      <span className="font-bold text-slate-800 text-[11px]">
                        {log.admin.name}
                      </span>
                    </div>

                    <span className="text-[11px] text-slate-400 hidden sm:inline">•</span>

                    <span className="text-[11px] font-mono text-slate-500">
                      {log.ipAddress}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectLog(log);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:text-violet-800 cursor-pointer self-end sm:self-center"
                  >
                    <span>View Audit Record</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
