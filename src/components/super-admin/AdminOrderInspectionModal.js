"use client";

import { CheckCircle2, ShieldCheck, X } from "lucide-react";

export default function AdminOrderInspectionModal({ isOpen, onClose, order }) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 space-y-4">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div>
            <span className="font-mono text-xs font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded">
              Order #{order.id}
            </span>
            <h3 className="text-base font-bold text-slate-900 font-headline mt-1">
              Order Escrow Details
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

        <div className="p-6 space-y-4 text-xs">
          <div>
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Service</label>
            <h4 className="text-sm font-bold text-slate-900 mt-0.5">{order.gigTitle}</h4>
          </div>

          <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <span className="text-[10px] text-slate-400 block font-medium">Client</span>
              <span className="font-bold text-slate-900 block mt-0.5">{order.client.name}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-medium">Freelancer</span>
              <span className="font-bold text-slate-900 block mt-0.5">{order.freelancer.name}</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80">
            <div>
              <span className="text-[10px] text-emerald-800 font-medium block">Total Contract Escrow</span>
              <span className="text-lg font-black text-emerald-950 font-headline block">${order.amount} USD</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white font-bold text-[10px]">
              {order.status}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-400 text-[11px]">
            <span>Order Date: {order.date}</span>
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Protected Escrow
            </span>
          </div>
        </div>

        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/70 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
