"use client";

import { Wrench, ShieldCheck, Clock, X, ArrowLeft, Mail } from "lucide-react";

export default function AdminMaintenancePreviewModal({
  isOpen = false,
  onClose,
  message = "",
  expectedReturnTime = "",
  supportEmail = "support@gigmarket.com",
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden flex flex-col">
        {/* Preview Chrome Bar */}
        <div className="px-5 py-3.5 bg-slate-900 text-white flex items-center justify-between text-xs border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="ml-2 font-mono text-[11px] text-slate-400">
              Live Client Preview: https://gigmarket.com/maintenance
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Maintenance Screen Content */}
        <div className="p-8 sm:p-10 text-center space-y-6 bg-gradient-to-b from-white via-slate-50/50 to-slate-100/60">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-sm shadow-violet-500/20">
              G
            </div>
            <span className="text-xl font-black text-slate-900 font-headline tracking-tight">
              GigMarket
            </span>
          </div>

          {/* Graphic Icon */}
          <div className="mx-auto w-16 h-16 rounded-3xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center shadow-xs">
            <Wrench className="w-8 h-8" />
          </div>

          {/* Headline */}
          <div>
            <h3 className="text-2xl font-black text-slate-900 font-headline tracking-tight">
              Platform Maintenance in Progress
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed max-w-md mx-auto">
              {message ||
                "GigMarket is currently undergoing scheduled platform upgrades and database performance optimizations. All client escrows and active orders remain secure. We will be back online shortly."}
            </p>
          </div>

          {/* Time & Escrow Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {expectedReturnTime && (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold shadow-2xs">
                <Clock className="w-3.5 h-3.5 text-violet-600" />
                <span>Estimated Return: {expectedReturnTime}</span>
              </div>
            )}

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Escrow Funds 100% Protected</span>
            </div>
          </div>

          {/* Support Line */}
          <div className="pt-4 border-t border-slate-200/80 text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <Mail className="w-3.5 h-3.5" />
            <span>Need emergency order assistance? Contact:</span>
            <a
              href={`mailto:${supportEmail}`}
              className="text-violet-600 font-bold hover:underline"
            >
              {supportEmail}
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-black transition cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
