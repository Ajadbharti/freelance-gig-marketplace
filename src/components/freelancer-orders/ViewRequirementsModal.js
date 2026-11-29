"use client";

import { X, FileText, CheckCircle2, Download, ExternalLink, User } from "lucide-react";

export default function ViewRequirementsModal({
  isOpen,
  onClose,
  order,
}) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200">
              Client Requirements
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Order #{order.id}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Client summary card */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={order.client.avatar}
                alt={order.client.name}
                className="h-10 w-10 rounded-full object-cover border border-slate-200"
              />
              <div>
                <h4 className="font-headline text-sm font-bold text-slate-900">
                  {order.client.name}
                </h4>
                <p className="text-xs text-slate-400 font-mono">
                  {order.client.company} · {order.client.email}
                </p>
              </div>
            </div>

            <span className="text-xs font-bold font-headline text-slate-900">
              {order.package}
            </span>
          </div>

          {/* Service Title */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
              Ordered Service
            </span>
            <p className="font-semibold text-xs sm:text-sm text-slate-900 mt-0.5">
              {order.gigTitle}
            </p>
          </div>

          {/* Submitted Requirements Text */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
              Client Project Specifications
            </span>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {order.requirements || "Client did not submit specific custom notes."}
            </div>
          </div>

          {/* Attached Requirement Document */}
          {order.requirementFile && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
                Submitted Attachment
              </span>
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-violet-50/50 border border-violet-100 text-xs">
                <div className="flex items-center gap-2 font-mono text-slate-800">
                  <FileText className="w-4 h-4 text-violet-600" />
                  <span className="truncate">{order.requirementFile}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-violet-700 font-bold hover:underline cursor-pointer">
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
