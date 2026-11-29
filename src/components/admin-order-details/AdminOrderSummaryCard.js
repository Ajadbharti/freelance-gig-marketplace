"use client";

import {
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  Layers,
  Package,
  RotateCcw,
  Sparkles,
  Tag,
} from "lucide-react";

export default function AdminOrderSummaryCard({ order }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-5">
      {/* Top Banner: Gig Info & Cover */}
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="relative w-full sm:w-28 h-28 rounded-2xl overflow-hidden border border-slate-200 shadow-2xs shrink-0 bg-slate-100">
          <img
            src={order.gig.thumbnail}
            alt={order.gig.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute bottom-1.5 left-1.5 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">
            {order.gig.category}
          </span>
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-bold text-violet-700 uppercase tracking-wider bg-violet-50 px-2.5 py-0.5 rounded-md border border-violet-100">
              Gig ID: {order.gig.id}
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              /{order.gig.slug}
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-black text-slate-900 font-headline leading-snug">
            {order.gig.title}
          </h2>

          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
            Selected Tier: <strong>{order.package.name}</strong> • {order.package.title}
          </p>
        </div>

        {/* Big Amount Capsule */}
        <div className="w-full sm:w-auto p-4 rounded-2xl bg-gradient-to-tr from-slate-900 to-indigo-950 text-white shrink-0 text-center sm:text-right shadow-md">
          <span className="text-[10px] text-violet-200 font-bold uppercase tracking-wider block">
            Total Order Price
          </span>
          <div className="text-2xl font-black font-headline text-white mt-0.5">
            ${order.financials.orderAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-emerald-400 font-bold mt-1 inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            {order.financials.paymentStatus}
          </span>
        </div>
      </div>

      {/* Package Specs Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 text-xs">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            Package Tier
          </span>
          <div className="font-bold text-slate-900 flex items-center gap-1">
            <Package className="w-3.5 h-3.5 text-violet-600" />
            <span>{order.package.name}</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            Delivery Window
          </span>
          <div className="font-bold text-slate-900 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>{order.package.deliveryTimeDays} Days Target</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            Revisions Included
          </span>
          <div className="font-bold text-slate-900 flex items-center gap-1">
            <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
            <span>{order.package.revisionsAllowed}</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
            Target Due Date
          </span>
          <div className="font-bold text-slate-900 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-violet-600" />
            <span>{order.dates.deliveryDate}</span>
          </div>
        </div>
      </div>

      {/* Package Features List */}
      <div className="p-4 rounded-xl bg-violet-50/40 border border-violet-100/80 space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-violet-900 block">
          Package Deliverables & Inclusions:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
          {order.package.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
