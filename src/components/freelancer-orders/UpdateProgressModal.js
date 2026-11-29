"use client";

import { useState } from "react";
import { TrendingUp, X, CheckCircle2 } from "lucide-react";

export default function UpdateProgressModal({
  isOpen,
  onClose,
  order,
  onSaveProgress,
}) {
  const [progressVal, setProgressVal] = useState(order?.progress || 50);
  const [note, setNote] = useState(order?.milestone || "");

  if (!isOpen || !order) return null;

  function handleSubmit() {
    onSaveProgress(order.id, progressVal, note);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden p-6 space-y-5 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="h-12 w-12 rounded-2xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600">
            <TrendingUp className="w-6 h-6" />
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
        <div className="space-y-4">
          <div>
            <h3 className="font-headline text-lg font-bold text-slate-900">
              Update Order Progress
            </h3>
            <p className="text-xs text-slate-500 font-sans mt-0.5">
              Order #{order.id} · {order.client.name}
            </p>
          </div>

          {/* Progress Slider */}
          <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 font-sans">
                Completion Status
              </span>
              <span className="font-headline text-lg font-extrabold text-violet-700">
                {progressVal}%
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={progressVal}
              onChange={(e) => setProgressVal(Number(e.target.value))}
              className="w-full accent-violet-600 cursor-pointer"
            />

            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>0% (Started)</span>
              <span>50% (Midway)</span>
              <span>100% (Ready)</span>
            </div>
          </div>

          {/* Milestone Note */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 font-sans block">
              Milestone Summary / Client Note
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Next.js auth and database models completed; working on Stripe checkout integration..."
              className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-600"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Save Progress</span>
          </button>
        </div>
      </div>
    </div>
  );
}
