"use client";

import { Check, Star, X } from "lucide-react";

export default function AdminGigPreviewModal({
  isOpen,
  onClose,
  gig,
  onApprove,
  onReject,
}) {
  if (!isOpen || !gig) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 space-y-4">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700 bg-violet-100 px-2 py-0.5 rounded-full">
              {gig.category}
            </span>
            <h3 className="text-base font-bold text-slate-900 font-headline mt-1">
              Gig Quality Inspection
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 space-y-4 text-xs sm:text-sm">
          <img
            src={gig.coverImage}
            alt={gig.title}
            className="w-full aspect-16/9 rounded-2xl object-cover ring-1 ring-slate-200"
          />

          <div>
            <h4 className="text-base font-bold text-slate-900 font-headline">
              {gig.title}
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {gig.description}
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <img
                src={gig.freelancer.avatar}
                alt={gig.freelancer.name}
                className="w-7 h-7 rounded-full object-cover"
              />
              <div>
                <span className="font-bold text-slate-900 block">{gig.freelancer.name}</span>
                <span className="text-[10px] text-slate-400">{gig.freelancer.completedOrders} orders completed</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 block font-medium">Starting Price</span>
              <span className="font-black text-slate-900 text-sm font-headline">${gig.startingPrice}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onReject?.(gig.id, gig.title);
              onClose();
            }}
            className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50/70 hover:bg-rose-100 text-rose-700 text-xs font-bold transition"
          >
            Reject Gig
          </button>

          <button
            type="button"
            onClick={() => {
              onApprove?.(gig.id, gig.title);
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
          >
            <Check className="w-4 h-4" />
            <span>Approve & Publish</span>
          </button>
        </div>
      </div>
    </div>
  );
}
