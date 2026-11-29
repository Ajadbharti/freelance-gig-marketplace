"use client";

import { AlertTriangle, ShieldAlert, Check, X } from "lucide-react";

export default function AdminConfirmSettingsModal({
  isOpen = false,
  onClose,
  onConfirm,
  title = "Confirm Settings Update",
  description = "Are you sure you want to proceed with this modification?",
  confirmText = "Confirm Changes",
  variant = "primary", // 'primary' | 'destructive' | 'warning'
  isProcessing = false,
}) {
  if (!isOpen) return null;

  const isDestructive = variant === "destructive" || variant === "warning";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center border shadow-2xs ${
                isDestructive
                  ? "bg-amber-50 text-amber-600 border-amber-200"
                  : "bg-violet-50 text-violet-600 border-violet-200"
              }`}
            >
              {isDestructive ? (
                <AlertTriangle className="w-4 h-4" />
              ) : (
                <ShieldAlert className="w-4 h-4" />
              )}
            </div>
            <h2 className="text-base font-bold text-slate-900 font-headline">
              {title}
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

        {/* Content */}
        <div className="p-6 text-xs text-slate-600 leading-relaxed space-y-3">
          <p>{description}</p>
          {isDestructive && (
            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-amber-800 text-[11px] font-medium">
              Note: This action will take immediate effect across all active user sessions and platform gateways.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200/60 transition cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isProcessing}
            className={`flex items-center gap-1.5 px-4.5 py-2 rounded-xl text-xs font-bold text-white shadow-xs transition cursor-pointer disabled:opacity-50 ${
              isDestructive
                ? "bg-amber-600 hover:bg-amber-700 shadow-amber-500/20"
                : "bg-violet-600 hover:bg-violet-700 shadow-violet-500/20"
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isProcessing ? "Processing..." : confirmText}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
