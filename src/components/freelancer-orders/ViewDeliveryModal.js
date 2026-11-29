"use client";

import { X, Send, Download, ExternalLink, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function ViewDeliveryModal({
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
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
              Work Delivered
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
          {/* Client Review Status Banner */}
          <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-blue-900 block">
                Client Review Status
              </span>
              <p className="text-xs text-blue-800">
                {order.clientReviewStatus}
              </p>
            </div>
          </div>

          {/* Delivery Date & Gig Title */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Submitted by you: {order.deliveredAt || "Recent"}</span>
              <span className="font-headline font-bold text-slate-900">
                ${order.amount} Escrow
              </span>
            </div>
            <h3 className="font-headline text-sm sm:text-base font-bold text-slate-900">
              {order.gigTitle}
            </h3>
            <p className="text-xs text-slate-500 font-sans">
              Client: {order.client.name} ({order.client.company})
            </p>
          </div>

          {/* Delivery Note */}
          <div className="space-y-1.5">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans">
              Your Delivery Message
            </h4>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {order.deliveryNote || "Delivery files and documentation provided."}
            </div>
          </div>

          {/* Attached Files & Links */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans">
              Transmitted Files
            </h4>

            {order.deliveryFile && (
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <span className="font-mono font-medium text-slate-800 truncate pr-2">
                  {order.deliveryFile}
                </span>
                <span className="inline-flex items-center gap-1 text-violet-600 font-semibold shrink-0 cursor-pointer hover:underline">
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </span>
              </div>
            )}

            {order.deliveryUrl && (
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <span className="font-mono font-medium text-slate-800 truncate pr-2">
                  {order.deliveryUrl}
                </span>
                <a
                  href={order.deliveryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-violet-600 font-semibold shrink-0 hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open URL</span>
                </a>
              </div>
            )}
          </div>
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
