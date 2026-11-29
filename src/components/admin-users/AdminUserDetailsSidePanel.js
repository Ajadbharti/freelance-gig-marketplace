"use client";

import {
  Activity,
  Award,
  Ban,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Edit2,
  ExternalLink,
  History,
  LayoutDashboard,
  Mail,
  MapPin,
  PauseCircle,
  Phone,
  PlayCircle,
  ShieldAlert,
  ShieldCheck,
  Star,
  UserCheck,
  X,
} from "lucide-react";

export default function AdminUserDetailsSidePanel({
  user,
  onClose,
  onManageAsUser,
  onEditUser,
  onTriggerSuspend,
  onTriggerReactivate,
  onTriggerBlock,
  onTriggerUnblock,
}) {
  if (!user) return null;

  const isFreelancer = user.role === "Freelancer";

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-200">
      {/* Panel Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
        <div>
          <span className="font-mono text-[11px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded border border-violet-200/60">
            {user.id}
          </span>
          <h3 className="text-base font-bold text-slate-900 font-headline mt-1">
            User Dossier
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Panel Body */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* User Card */}
        <div className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80 text-center relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-3xl object-cover ring-4 ring-white shadow-xs mx-auto mb-3"
          />

          <h4 className="text-base font-bold text-slate-900 font-headline">
            {user.name}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">{user.title || user.location}</p>

          <div className="flex items-center justify-center gap-2 mt-2.5">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                isFreelancer
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-200/70"
                  : "bg-blue-50 text-blue-700 border border-blue-200/70"
              }`}
            >
              {isFreelancer ? <Briefcase className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
              <span>{user.role}</span>
            </span>

            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                user.status === "Active"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                  : user.status === "Suspended"
                  ? "bg-amber-50 text-amber-700 border-amber-200/80"
                  : "bg-rose-50 text-rose-700 border-rose-200/80"
              }`}
            >
              {user.status}
            </span>
          </div>

          {/* Manage as User Action Button */}
          <button
            type="button"
            onClick={() => onManageAsUser(user)}
            className="w-full mt-4 py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-xs hover:shadow-sm cursor-pointer"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Manage as {isFreelancer ? "Freelancer" : "Client"}</span>
          </button>
        </div>

        {/* Contact & Registration Information */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3 text-xs">
          <div className="flex items-center gap-3 text-slate-700">
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-mono text-[11px] truncate">{user.email}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-700">
            <Phone className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{user.phone || "Not specified"}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-700">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{user.location || "San Francisco, USA"}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-700">
            <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Member since {user.registeredDate}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-700">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Last active: {user.lastActive}</span>
          </div>
        </div>

        {/* Profile Completion & Performance Metrics */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="text-slate-600">Profile Completion</span>
              <span className="font-bold text-slate-900">{user.profileCompletion}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-violet-600 rounded-full"
                style={{ width: `${user.profileCompletion}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
              <span className="text-[10px] text-slate-400 font-medium block">Total Orders</span>
              <span className="text-base font-black text-slate-900 font-headline block mt-0.5">
                {user.totalOrders}
              </span>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70">
              <span className="text-[10px] text-slate-400 font-medium block">Rating Score</span>
              <div className="flex items-center gap-1 mt-0.5">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-sm font-black text-slate-900 font-headline">
                  {user.rating > 0 ? user.rating : "N/A"}
                </span>
              </div>
            </div>
          </div>

          {user.totalVolume && (
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-500 font-medium">Marketplace Volume</span>
              <span className="font-bold text-slate-900 font-headline">{user.totalVolume}</span>
            </div>
          )}
        </div>

        {/* Recent Activity Stream */}
        <div className="space-y-3">
          <h5 className="text-xs font-bold text-slate-900 font-headline uppercase tracking-wider flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-violet-600" />
            <span>Recent Activity Audit</span>
          </h5>

          <div className="space-y-2">
            {user.recentActivity?.map((act, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-0.5"
              >
                <p className="font-medium text-slate-800 leading-snug">{act.text}</p>
                <span className="text-[10px] text-slate-400 font-mono">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Governance Quick Action Buttons */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h5 className="text-xs font-bold text-slate-900 font-headline uppercase tracking-wider">
            Governance Actions
          </h5>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onEditUser(user)}
              className="py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
            >
              <Edit2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Edit Record</span>
            </button>

            {user.status === "Suspended" ? (
              <button
                type="button"
                onClick={() => onTriggerReactivate(user)}
                className="py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <PlayCircle className="w-3.5 h-3.5" />
                <span>Reactivate</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onTriggerSuspend(user)}
                className="py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <PauseCircle className="w-3.5 h-3.5" />
                <span>Suspend</span>
              </button>
            )}

            {user.status === "Blocked" ? (
              <button
                type="button"
                onClick={() => onTriggerUnblock(user)}
                className="col-span-2 py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                <span>Lift Account Block</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onTriggerBlock(user)}
                className="col-span-2 py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <Ban className="w-3.5 h-3.5" />
                <span>Block Account Permanently</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
