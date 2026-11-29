"use client";

import Link from "next/link";
import { MapPin, MessageSquare, ShoppingBag, Star, UserCheck } from "lucide-react";

export default function OrderClientCard({ client, onContactClient }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
          Client Information
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Online</span>
        </span>
      </div>

      {/* Avatar & Name */}
      <div className="flex items-center gap-3.5">
        <div className="relative">
          <img
            src={client.avatar}
            alt={client.name}
            className="h-14 w-14 rounded-2xl object-cover border border-slate-200 shadow-2xs"
          />
          <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        </div>

        <div className="min-w-0 space-y-0.5">
          <h4 className="font-headline text-base font-bold text-slate-900 truncate">
            {client.name}
          </h4>
          <p className="text-xs text-slate-500 font-sans truncate">
            {client.company}
          </p>
          <div className="flex items-center gap-1 text-[11px] text-slate-400 font-sans">
            <MapPin className="w-3 h-3 text-slate-400" />
            <span>{client.location}</span>
          </div>
        </div>
      </div>

      {/* Client Stats Strip */}
      <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
        <div>
          <span className="text-[10px] font-bold uppercase text-slate-400 block font-sans">
            Total Orders
          </span>
          <span className="font-bold text-slate-900 font-mono">
            {client.totalOrders} with you
          </span>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase text-slate-400 block font-sans">
            Client Rating
          </span>
          <div className="flex items-center gap-1 font-bold text-slate-900">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{client.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Contact Client Button */}
      <button
        type="button"
        onClick={onContactClient}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition cursor-pointer shadow-2xs"
      >
        <MessageSquare className="w-4 h-4 text-violet-600" />
        <span>Contact Client</span>
      </button>
    </div>
  );
}
