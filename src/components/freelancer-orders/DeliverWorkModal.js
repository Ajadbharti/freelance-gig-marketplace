"use client";

import { useState } from "react";
import { Send, UploadCloud, X, Link as LinkIcon, FileCheck, CheckCircle2 } from "lucide-react";

export default function DeliverWorkModal({
  isOpen,
  onClose,
  order,
  onConfirmDelivery,
}) {
  const [deliveryNote, setDeliveryNote] = useState(
    "Hi " +
      (order?.client?.name?.split(" ")[0] || "there") +
      ", your order is complete! I have attached the complete source code and deployment instructions. Please review and let me know if you need any adjustments."
  );
  const [deliveryUrl, setDeliveryUrl] = useState("https://github.com/alex-morgan/preview-deployment");
  const [fileName, setFileName] = useState("full_source_code_v1.0.zip (18.4 MB)");

  if (!isOpen || !order) return null;

  function handleSubmit(e) {
    e.preventDefault();
    onConfirmDelivery(order.id, {
      deliveryNote,
      deliveryUrl,
      deliveryFile: fileName,
      deliveredAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    });
    onClose();
  }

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
            <div className="h-10 w-10 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-headline text-base font-bold text-slate-900">
                Deliver Completed Work
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Order #{order.id} · ${order.amount} Payout
              </p>
            </div>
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Deliverable File Attachment */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 font-sans block">
              Deliverable Files / Package (ZIP, TAR, PDF)
            </label>

            <div className="p-4 rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/30 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    className="text-xs sm:text-sm font-bold text-slate-900 bg-transparent focus:outline-none w-full"
                  />
                  <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>File scanned &amp; ready to transmit</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Staging / Repo URL */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 font-sans block">
              Live Staging or Repository URL (Optional)
            </label>
            <div className="relative">
              <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                value={deliveryUrl}
                onChange={(e) => setDeliveryUrl(e.target.value)}
                placeholder="https://..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600"
              />
            </div>
          </div>

          {/* Message to Client */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 font-sans block">
              Delivery Note / Instructions to Client
            </label>
            <textarea
              rows={4}
              required
              value={deliveryNote}
              onChange={(e) => setDeliveryNote(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 leading-relaxed"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
            <span className="font-bold block">Escrow Milestone Protection:</span>
            <span>Once submitted, the client will have 3 days to inspect your work or request a revision. If no action is taken, funds will be released to your available balance automatically.</span>
          </div>

          {/* Footer Buttons */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Submit Final Delivery</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
