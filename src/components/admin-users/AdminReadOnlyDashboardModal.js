"use client";

import {
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Eye,
  FolderKanban,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Package,
  ShieldCheck,
  ShoppingBag,
  Star,
  UserCheck,
  X,
} from "lucide-react";

export default function AdminReadOnlyDashboardModal({
  isOpen,
  onClose,
  user,
}) {
  if (!isOpen || !user) return null;

  const isFreelancer = user.role === "Freelancer";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]">
        {/* Governance Top Banner */}
        <div className="bg-gradient-to-r from-violet-900 via-indigo-950 to-slate-900 text-white px-6 py-3 flex items-center justify-between text-xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-amber-400 text-slate-950 font-black text-[10px]">
              READ-ONLY ADMIN
            </span>
            <span className="font-semibold text-violet-200">
              Inspection Mode • Simulating {isFreelancer ? "Freelancer" : "Client"} Portal for <strong>{user.name}</strong>
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
            <ShieldCheck className="w-3.5 h-3.5" />
            No Session Impersonation (Audit Safe)
          </span>
        </div>

        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-2xl object-cover ring-2 ring-violet-200 shadow-2xs"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 font-headline">
                  {user.name}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[10px] font-bold">
                  {user.role}
                </span>
                <span className="font-mono text-xs text-slate-400">({user.id})</span>
              </div>
              <p className="text-xs text-slate-500">{user.email} • {user.location}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body - Read-only Dashboard Preview */}
        <div className="p-6 overflow-y-auto space-y-6 bg-slate-50/50">
          {/* Key Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Total Orders
              </span>
              <span className="text-2xl font-black text-slate-900 font-headline block mt-1">
                {user.totalOrders}
              </span>
              <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">
                All-time completed
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {isFreelancer ? "Total Earnings" : "Total Spend"}
              </span>
              <span className="text-2xl font-black text-slate-900 font-headline block mt-1">
                {user.totalVolume || "$14,850"}
              </span>
              <span className="text-[10px] text-violet-600 font-semibold block mt-0.5">
                Settled through Escrow
              </span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Rating
              </span>
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-2xl font-black text-slate-900 font-headline">
                  {user.rating || "5.0"}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block mt-0.5">Verified Client Reviews</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Account Status
              </span>
              <span className="text-base font-black text-emerald-700 block mt-1">
                {user.status}
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">KYC Verified</span>
            </div>
          </div>

          {/* Read-Only Portal Simulation Notice */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
            <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Administrative Read-Only Inspection</p>
              <p className="text-[11px] text-amber-800 leading-relaxed mt-0.5">
                You are viewing this account state strictly through Super Admin governance telemetry. No user cookie session is active, preventing accidental actions or privilege escalations.
              </p>
            </div>
          </div>

          {/* Simulated Active Projects / Gigs */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
            <h4 className="text-xs font-bold text-slate-900 font-headline uppercase tracking-wider flex items-center gap-2">
              <Package className="w-4 h-4 text-violet-600" />
              <span>
                {isFreelancer ? "Freelancer Gigs & Active Services" : "Client Active Projects & Orders"}
              </span>
            </h4>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">
                    {isFreelancer
                      ? "Full-stack SaaS web application with Next.js and Tailwind"
                      : "Order #ORD-8790: SaaS Platform Scaffold & Supabase Models"}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Category: Full-Stack Development • Standard Tier ($280)
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  Active
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">
                    {isFreelancer
                      ? "High-throughput REST API with Express & MongoDB"
                      : "Order #ORD-8712: High-Volume REST API Endpoints"}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Category: Backend Architecture • Delivered for Review ($320)
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                  Delivered
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-white flex items-center justify-between shrink-0 text-xs">
          <span className="text-slate-400 font-mono text-[11px]">
            Audit Session ID: ADM-INSP-{Date.now().toString().slice(-6)}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition cursor-pointer"
          >
            Close Inspection View
          </button>
        </div>
      </div>
    </div>
  );
}
