"use client";

import { Calendar, Clock, DollarSign, Layers, ShieldCheck, User } from "lucide-react";

export default function OrderSummaryCard({ order }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left: Gig Thumbnail & Title */}
        <div className="flex items-start gap-4 min-w-0 max-w-2xl">
          <div className="relative h-20 w-24 sm:h-24 sm:w-32 rounded-2xl overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
            <img
              src={order.gigCover}
              alt={order.gigTitle}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-1.5 min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
              Ordered Service
            </span>
            <h2 className="font-headline text-base sm:text-lg font-bold text-slate-900 leading-snug line-clamp-2">
              {order.gigTitle}
            </h2>

            {/* Client summary pill */}
            <div className="flex items-center gap-2 pt-0.5">
              <img
                src={order.client.avatar}
                alt={order.client.name}
                className="h-6 w-6 rounded-full object-cover border border-slate-200"
              />
              <span className="text-xs font-semibold text-slate-800">
                {order.client.name}
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs text-slate-500 font-mono">
                {order.client.company}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Key Specs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:border-l lg:border-slate-100 lg:pl-6 shrink-0">
          {/* Selected Package */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block flex items-center gap-1">
              <Layers className="w-3 h-3 text-slate-400" />
              <span>Package</span>
            </span>
            <p className="font-semibold text-xs sm:text-sm text-slate-900 font-sans">
              {order.package}
            </p>
          </div>

          {/* Delivery Deadline */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-600" />
              <span>Deadline</span>
            </span>
            <p className="font-semibold text-xs sm:text-sm text-slate-900 font-mono">
              {order.deadline.split("·")[0]}
            </p>
            {order.daysLeft > 0 && (
              <span className="text-[10px] text-amber-700 font-bold block">
                {order.daysLeft} days remaining
              </span>
            )}
          </div>

          {/* Order Amount */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block flex items-center gap-1">
              <DollarSign className="w-3 h-3 text-emerald-600" />
              <span>Order Total</span>
            </span>
            <p className="font-headline text-xl sm:text-2xl font-extrabold text-slate-900">
              ${order.baseAmount + (order.extrasAmount || 0)}
            </p>
          </div>

          {/* Payment Status */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              <span>Payment</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span>Escrow Secured</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
