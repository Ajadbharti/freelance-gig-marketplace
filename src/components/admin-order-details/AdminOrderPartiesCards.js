"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Mail,
  MapPin,
  ShieldAlert,
  Star,
  User,
  UserCheck,
} from "lucide-react";

export default function AdminOrderPartiesCards({
  order,
  onViewClientProfile,
  onViewFreelancerProfile,
  onManageAsClient,
  onManageAsFreelancer,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* 1. CLIENT CARD */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <User className="w-4 h-4 text-violet-600" />
              <span>Client Profile</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Verified Buyer
            </span>
          </div>

          <div className="flex items-center gap-3.5 mt-4">
            <img
              src={order.client.avatar}
              alt={order.client.name}
              className="w-14 h-14 rounded-2xl object-cover border-2 border-violet-100 shadow-xs shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base truncate">
                {order.client.name}
              </h3>
              <p className="text-xs text-slate-500 truncate">
                {order.client.company || "Independent Buyer"}
              </p>
              <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                <MapPin className="w-3 h-3 text-slate-400" />
                <span>{order.client.country}</span>
                <span>•</span>
                <span>Member since {order.client.memberSince}</span>
              </div>
            </div>
          </div>

          {/* Client Metrics */}
          <div className="grid grid-cols-2 gap-2.5 mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">
                Email Address
              </span>
              <div className="font-medium text-slate-800 text-[11px] truncate mt-0.5">
                {order.client.email}
              </div>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">
                Lifetime Orders
              </span>
              <div className="font-bold text-slate-900 text-sm mt-0.5">
                {order.client.totalOrdersCount} orders placed
              </div>
            </div>
          </div>
        </div>

        {/* Client Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onViewClientProfile(order.client)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition shadow-2xs cursor-pointer"
          >
            <span>View Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={() => onManageAsClient(order.client)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs cursor-pointer"
            title="Open secure read-only admin inspection for this client"
          >
            <Lock className="w-3 h-3 text-violet-300" />
            <span>Manage as Client</span>
          </button>
        </div>
      </div>

      {/* 2. FREELANCER CARD */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              <span>Freelancer Specialist</span>
            </div>
            <span className="text-[10px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full border border-violet-200">
              {order.freelancer.level}
            </span>
          </div>

          <div className="flex items-center gap-3.5 mt-4">
            <img
              src={order.freelancer.avatar}
              alt={order.freelancer.name}
              className="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-100 shadow-xs shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-slate-900 text-sm sm:text-base truncate">
                {order.freelancer.name}
              </h3>
              <p className="text-xs text-slate-500 truncate">
                {order.freelancer.title}
              </p>
              <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                <MapPin className="w-3 h-3 text-slate-400" />
                <span>{order.freelancer.country}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-700 font-semibold">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {order.freelancer.rating} ({order.freelancer.reviewsCount})
                </span>
              </div>
            </div>
          </div>

          {/* Freelancer Metrics */}
          <div className="grid grid-cols-2 gap-2.5 mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">
                Email Address
              </span>
              <div className="font-medium text-slate-800 text-[11px] truncate mt-0.5">
                {order.freelancer.email}
              </div>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">
                Completed Orders
              </span>
              <div className="font-bold text-slate-900 text-sm mt-0.5">
                {order.freelancer.reviewsCount} delivered
              </div>
            </div>
          </div>
        </div>

        {/* Freelancer Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onViewFreelancerProfile(order.freelancer)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition shadow-2xs cursor-pointer"
          >
            <span>View Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={() => onManageAsFreelancer(order.freelancer)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs cursor-pointer"
            title="Open secure read-only admin inspection for this freelancer"
          >
            <Lock className="w-3 h-3 text-emerald-300" />
            <span>Manage as Freelancer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
