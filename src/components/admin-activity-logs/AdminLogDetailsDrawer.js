"use client";

import Image from "next/image";
import Link from "next/link";
import {
  X,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Clock,
  Globe,
  Monitor,
  Lock,
  ArrowRight,
  User,
  Sliders,
  HelpCircle,
} from "lucide-react";

export default function AdminLogDetailsDrawer({
  isOpen = false,
  onClose,
  log = null,
}) {
  if (!isOpen || !log) return null;

  const isFailed = log.result === "Failed";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Slide-out Drawer */}
      <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white shadow-2xl border-l border-slate-200/90 flex flex-col animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                {log.id}
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  isFailed
                    ? "bg-rose-50 text-rose-700 border-rose-200"
                    : log.isSecuritySensitive
                    ? "bg-amber-50 text-amber-800 border-amber-300"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}
              >
                {log.result}
              </span>
            </div>
            <h2 className="text-base font-bold text-slate-900 font-headline mt-1">
              Audit Event Details
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs text-slate-600">
          {/* Action Overview Card */}
          <div
            className={`p-4 rounded-2xl border ${
              isFailed
                ? "bg-rose-50/40 border-rose-200"
                : log.isSecuritySensitive
                ? "bg-amber-50/30 border-amber-200"
                : "bg-slate-50/70 border-slate-200/80"
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Action Executed
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                {log.relativeTime}
              </span>
            </div>
            <div className="text-sm font-black text-slate-900 font-headline">
              {log.action}
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {log.description}
            </p>
          </div>

          {/* Admin Agent Identity */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Administrative Actor
            </span>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              {log.admin.avatar ? (
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-200">
                  <Image
                    src={log.admin.avatar}
                    alt={log.admin.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-700 font-bold flex items-center justify-center shrink-0">
                  {log.admin.name.charAt(0)}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">
                    {log.admin.name}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800">
                    {log.admin.role}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 block font-mono truncate">
                  {log.admin.email}
                </span>
              </div>
            </div>
          </div>

          {/* Target Resource & ID */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Affected Entity
            </span>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="text-[10px] text-slate-400 block">Resource Type</span>
                <span className="font-bold text-slate-900 text-xs">
                  {log.targetResource}
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="text-[10px] text-slate-400 block">Target ID</span>
                <span className="font-mono font-bold text-slate-900 text-xs">
                  {log.targetId}
                </span>
              </div>
            </div>
          </div>

          {/* Before & After Values Comparison */}
          {(log.previousValue || log.newValue) && (
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                State Transition (Diff)
              </span>
              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-200 text-xs">
                  <span className="text-[10px] font-bold text-rose-800 block mb-0.5 uppercase tracking-wider">
                    Previous Value
                  </span>
                  <span className="font-mono text-rose-900 font-semibold block">
                    {log.previousValue || "N/A (New Entry)"}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs">
                  <span className="text-[10px] font-bold text-emerald-800 block mb-0.5 uppercase tracking-wider">
                    New Value (Committed)
                  </span>
                  <span className="font-mono text-emerald-900 font-bold block">
                    {log.newValue}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Admin Provided Justification / Reason */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Audit Reason & Policy Justification
            </span>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed font-sans">
              {log.reason || "Standard scheduled workflow execution."}
            </div>
          </div>

          {/* Network & Device Telemetry */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Client & Network Telemetry
            </span>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  <span>IP Address & Location:</span>
                </span>
                <span className="font-mono font-bold text-slate-800">
                  {log.ipAddress} ({log.location})
                </span>
              </div>

              <div className="flex items-start justify-between gap-4 pt-2 border-t border-slate-200/60">
                <span className="text-slate-400 shrink-0 flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5" />
                  <span>User Agent:</span>
                </span>
                <span className="font-mono text-[10px] text-slate-600 text-right truncate">
                  {log.userAgent}
                </span>
              </div>
            </div>
          </div>

          {/* Immutability Seal */}
          <div className="p-3 rounded-xl bg-violet-50/60 border border-violet-200/80 flex items-center gap-2.5 text-[11px] text-violet-800">
            <Lock className="w-4 h-4 text-violet-600 shrink-0" />
            <span>
              <strong>Cryptographic Seal:</strong> Immutable audit entry registered at {log.timestamp}. Read-only compliance preservation.
            </span>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
          >
            Close Panel
          </button>

          {log.relatedLink && (
            <Link
              href={log.relatedLink}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 shadow-xs shadow-violet-500/20 transition"
            >
              <span>View Target {log.targetResource}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
