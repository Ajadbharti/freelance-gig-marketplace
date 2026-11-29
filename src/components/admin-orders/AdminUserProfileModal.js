"use client";

import { CheckCircle2, ExternalLink, Mail, MapPin, Star, User, X } from "lucide-react";

export default function AdminUserProfileModal({
  isOpen,
  user,
  userType = "client", // 'client' | 'freelancer'
  onClose,
}) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
              {userType === "client" ? "Client Profile" : "Freelancer Profile"}
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-violet-100 shadow-xs"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-black text-slate-900 text-base leading-tight">
                  {user.name}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {user.title || user.company || user.email}
                </p>
                <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{user.country || "Global"}</span>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">
                  {userType === "client" ? "Total Orders" : "Reviews"}
                </span>
                <div className="font-black text-slate-900 text-sm mt-0.5">
                  {user.totalOrdersCount || user.reviewsCount || 1}
                </div>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">
                  {userType === "client" ? "Platform Status" : "Rating"}
                </span>
                <div className="font-bold text-slate-900 text-sm mt-0.5 flex items-center gap-1">
                  {userType === "client" ? (
                    <span className="text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {user.rating} ({user.reviewsCount})
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 text-xs">
              <span className="text-slate-500 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                Email:
              </span>
              <strong className="text-slate-800 font-mono text-[11px]">
                {user.email}
              </strong>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end p-4 border-t border-slate-100 bg-slate-50/60">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
