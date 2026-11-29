"use client";

import { ShieldCheck, UserCheck, X } from "lucide-react";

export default function AdminUserInspectionModal({ isOpen, onClose, user }) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200 space-y-4">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-violet-700 bg-violet-100 px-2 py-0.5 rounded-full">
              {user.role} Profile
            </span>
            <h3 className="text-base font-bold text-slate-900 font-headline mt-1">
              User Record Inspection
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
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-100"
            />
            <div>
              <h4 className="text-base font-bold text-slate-900">{user.name}</h4>
              <p className="text-xs text-slate-500 font-mono">{user.email}</p>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                Status: {user.status}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">User ID</span>
              <span className="font-mono font-bold text-slate-800">{user.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Account Type</span>
              <span className="font-semibold text-slate-800">{user.role} Account</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Registration Date</span>
              <span className="font-semibold text-slate-800">{user.registeredDate}</span>
            </div>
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
