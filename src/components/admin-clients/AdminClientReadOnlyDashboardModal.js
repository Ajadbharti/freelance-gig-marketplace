"use client";

import {
  ArrowUpRight,
  Bookmark,
  Building2,
  CheckCircle2,
  DollarSign,
  Lock,
  Shield,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";

export default function AdminClientReadOnlyDashboardModal({
  isOpen,
  onClose,
  client,
}) {
  if (!isOpen || !client) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 animate-in zoom-in-95 duration-200 my-8 max-h-[90vh] flex flex-col">
        {/* Governance Security Banner */}
        <div className="bg-gradient-to-r from-violet-700 via-indigo-700 to-purple-800 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-wide uppercase">
                  ADMIN AUDIT INSPECTION MODE
                </span>
                <span className="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-bold">
                  READ-ONLY
                </span>
              </div>
              <p className="text-xs text-violet-100 mt-0.5">
                Simulated dashboard for <strong className="text-white">{client.name}</strong> ({client.company}). Zero session impersonation.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="self-end sm:self-center px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
          >
            <X className="w-4 h-4" />
            <span>Exit Inspection</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Header Summary Card */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-3.5">
              <img
                src={client.avatar}
                alt={client.name}
                className="w-12 h-12 rounded-2xl object-cover ring-2 ring-violet-200"
              />
              <div>
                <h4 className="font-bold text-slate-900 text-base">{client.name}</h4>
                <p className="text-xs text-violet-700 font-semibold">{client.company}</p>
                <p className="text-[11px] text-slate-500">{client.email} • {client.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                Status: {client.accountStatus}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-200 font-bold">
                Joined: {client.joinedDate}
              </span>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-semibold text-slate-500">Total Spent</span>
              <h5 className="text-lg font-black text-slate-900 mt-1">
                {client.spending.formattedTotal}
              </h5>
              <span className="text-[10px] text-violet-600 font-bold">All completed orders</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-semibold text-slate-500">In Escrow</span>
              <h5 className="text-lg font-black text-amber-700 mt-1">
                {client.spending.formattedInEscrow}
              </h5>
              <span className="text-[10px] text-amber-600 font-bold">Safe deposit hold</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-semibold text-slate-500">Active Orders</span>
              <h5 className="text-lg font-black text-slate-900 mt-1">
                {client.activeOrders} In Flight
              </h5>
              <span className="text-[10px] text-blue-600 font-bold">Awaiting milestone</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-[11px] font-semibold text-slate-500">Completed Orders</span>
              <h5 className="text-lg font-black text-slate-900 mt-1">
                {client.completedOrders} Delivered
              </h5>
              <span className="text-[10px] text-emerald-600 font-bold">Verified milestones</span>
            </div>
          </div>

          {/* Recent Orders in Client Workspace */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Current Active & Delivered Orders
              </h5>
              <span className="text-xs text-slate-500 font-semibold">
                {client.recentOrderActivity.length} recent orders
              </span>
            </div>

            {client.recentOrderActivity.length === 0 ? (
              <p className="text-xs text-slate-400 p-4 bg-slate-50 rounded-xl text-center">
                No orders currently recorded for this client.
              </p>
            ) : (
              <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100">
                {client.recentOrderActivity.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white hover:bg-slate-50 transition"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={ord.freelancerAvatar}
                        alt={ord.freelancerName}
                        className="w-9 h-9 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-violet-700">
                            {ord.id}
                          </span>
                          <span className="text-xs font-bold text-slate-900">
                            Specialist: {ord.freelancerName}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-1">{ord.gigTitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className="font-black text-slate-900 text-xs">
                        ${ord.amount}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ord.status === "Completed"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : ord.status === "In Progress"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {ord.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bookmarked Gigs */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Client Saved Services Snapshot
            </h5>
            {client.savedGigs.length === 0 ? (
              <p className="text-xs text-slate-400 p-4 bg-slate-50 rounded-xl text-center">
                No saved gigs bookmarked by this client.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {client.savedGigs.map((g) => (
                  <div
                    key={g.id}
                    className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-violet-700 bg-violet-100/70 px-2 py-0.5 rounded">
                        {g.category}
                      </span>
                      <span className="text-xs font-black text-slate-900">
                        ${g.startingPrice}
                      </span>
                    </div>
                    <h6 className="text-xs font-bold text-slate-900 line-clamp-2">
                      {g.title}
                    </h6>
                    <p className="text-[11px] text-slate-500">
                      By {g.freelancerName} • ★ {g.rating}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs shrink-0">
          <span className="text-slate-500 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-violet-600" />
            Super Admin Governance Audit Trail Logged
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold transition cursor-pointer"
          >
            Close Snapshot
          </button>
        </div>
      </div>
    </div>
  );
}
