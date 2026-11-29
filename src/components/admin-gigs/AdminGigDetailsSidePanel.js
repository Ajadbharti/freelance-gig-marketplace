"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  DollarSign,
  Edit3,
  ExternalLink,
  Layers,
  Lock,
  Package,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShoppingBag,
  Star,
  Tag,
  Trash2,
  User,
  X,
  XCircle,
} from "lucide-react";

export default function AdminGigDetailsSidePanel({
  gig,
  onClose,
  onViewPublicGig,
  onViewFreelancerProfile,
  onEditGig,
  onPublishGig,
  onSuspendGig,
  onRejectGig,
  onRestoreGig,
  onDeleteGig,
}) {
  const [activeTab, setActiveTab] = useState("packages"); // 'packages' | 'overview' | 'moderation'
  const [moderationReason, setModerationReason] = useState("copyright_concern");
  const [moderationNotes, setModerationNotes] = useState("");

  if (!gig) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Side Panel Drawer */}
      <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-white shadow-2xl border-l border-slate-200 flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="h-16 px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md border border-violet-200/60">
              {gig.id}
            </span>
            <span className="text-xs font-bold text-slate-500">Service Moderation Dossier</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Cover Media & Header Card */}
          <div className="space-y-3">
            <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-slate-900 ring-1 ring-slate-200 shadow-xs">
              <img
                src={gig.coverImage}
                alt={gig.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex gap-1.5">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold shadow-sm ${
                    gig.status === "Published"
                      ? "bg-emerald-600 text-white"
                      : gig.status === "Approved"
                      ? "bg-violet-600 text-white"
                      : gig.status === "Pending"
                      ? "bg-amber-500 text-white"
                      : gig.status === "Suspended"
                      ? "bg-rose-600 text-white"
                      : "bg-slate-800 text-white"
                  }`}
                >
                  {gig.status}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-md bg-violet-50 text-violet-700 font-bold">
                  {gig.category}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 font-medium">{gig.subcategory}</span>
              </div>

              <h3 className="font-headline font-black text-slate-900 text-base sm:text-lg leading-snug">
                {gig.title}
              </h3>

              <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-1">
                <span>Created {gig.createdDate}</span>
                <span>•</span>
                <span>Updated {gig.updatedDate}</span>
              </div>
            </div>
          </div>

          {/* Freelancer Profile Snippet */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={gig.freelancer.avatar}
                alt={gig.freelancer.name}
                className="w-10 h-10 rounded-xl object-cover ring-2 ring-white"
              />
              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                  {gig.freelancer.name}
                </h4>
                <p className="text-[11px] text-violet-700 font-semibold">
                  {gig.freelancer.level} • ★ {gig.freelancer.rating} ({gig.freelancer.totalReviews})
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onViewFreelancerProfile(gig.freelancer)}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold transition shadow-2xs cursor-pointer flex items-center gap-1"
            >
              <User className="w-3.5 h-3.5 text-violet-600" />
              <span>Profile</span>
            </button>
          </div>

          {/* Quick Metrics (Orders & Ratings) */}
          <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Orders</span>
              <p className="text-base font-black text-slate-900 mt-0.5">{gig.totalOrders}</p>
            </div>
            <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100">
              <span className="text-[10px] text-emerald-700 uppercase font-semibold">Completed</span>
              <p className="text-base font-black text-emerald-800 mt-0.5">{gig.completedOrders}</p>
            </div>
            <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-100">
              <span className="text-[10px] text-amber-700 uppercase font-semibold">Rating</span>
              <p className="text-base font-black text-amber-800 mt-0.5 flex items-center justify-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {gig.averageRating > 0 ? gig.averageRating.toFixed(2) : "New"}
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab("packages")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer ${
                activeTab === "packages"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Packages & Pricing
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer ${
                activeTab === "overview"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Description & Tags
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("moderation")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer flex items-center gap-1 ${
                activeTab === "moderation"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-violet-600" />
              <span>Moderation Action</span>
            </button>
          </div>

          {/* TAB 1: PACKAGES & PRICING */}
          {activeTab === "packages" && (
            <div className="space-y-4">
              {["basic", "standard", "premium"].map((pkgKey) => {
                const pkg = gig.packages[pkgKey];
                if (!pkg) return null;

                const isPremium = pkgKey === "premium";
                const isStandard = pkgKey === "standard";

                return (
                  <div
                    key={pkgKey}
                    className={`p-4 rounded-2xl border transition ${
                      isStandard
                        ? "border-violet-300 bg-violet-50/20 shadow-xs"
                        : "border-slate-200/90 bg-white"
                    } space-y-3`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-violet-700 bg-violet-100/70 px-2 py-0.5 rounded">
                          {pkgKey} Tier
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm mt-1">{pkg.name}</h4>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-black text-slate-900">${pkg.price}</span>
                        <p className="text-[10px] text-slate-400">USD</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/80 p-2.5 rounded-xl border border-slate-100">
                      {pkg.description}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-slate-600 font-semibold pt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {pkg.deliveryDays} Days Delivery
                      </span>
                      <span className="flex items-center gap-1">
                        <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                        {pkg.revisions === 99 ? "Unlimited" : pkg.revisions} Revisions
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-700">Included Features:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                        {pkg.features.map((feat, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: DESCRIPTION & TAGS */}
          {activeTab === "overview" && (
            <div className="space-y-5">
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Full Service Description
                </h4>
                <div className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/80 whitespace-pre-line">
                  {gig.description}
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Search Tags
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {gig.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-100 text-xs font-semibold flex items-center gap-1"
                    >
                      <Tag className="w-3 h-3 text-violet-500" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Moderation History if suspended or rejected */}
              {gig.moderationReason && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs space-y-1">
                  <span className="font-bold text-rose-900 uppercase tracking-wide flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                    Prior Moderation Action Note:
                  </span>
                  <p className="text-rose-800 leading-relaxed">{gig.moderationReason}</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: MODERATION ACTION */}
          {activeTab === "moderation" && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-xs">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-violet-600" />
                <h4 className="font-bold text-slate-900 uppercase tracking-wider">
                  Admin Moderation Enforcement
                </h4>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Super Admins can publish, suspend, reject, or restore this marketplace offering. Provide a reason when enforcing disciplinary actions.
              </p>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Moderation Reason</label>
                <select
                  value={moderationReason}
                  onChange={(e) => setModerationReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold focus:ring-2 focus:ring-violet-500/20"
                >
                  <option value="copyright_concern">Suspected Copyright / Plagiarism</option>
                  <option value="unrealistic_pricing">Misleading Scope or Unrealistic Pricing</option>
                  <option value="prohibited_content">Prohibited Terms of Service Content</option>
                  <option value="low_quality_deliverables">Repeated Low Deliverable Quality Claims</option>
                  <option value="off_platform_solicitation">Off-Platform Payment Solicitation</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Moderation Audit Note</label>
                <textarea
                  rows={2}
                  value={moderationNotes}
                  onChange={(e) => setModerationNotes(e.target.value)}
                  placeholder="Internal rationale for marketplace compliance log..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:ring-2 focus:ring-violet-500/20 resize-none"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                {gig.status !== "Published" && (
                  <button
                    type="button"
                    onClick={() => onPublishGig(gig)}
                    className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Publish / Approve</span>
                  </button>
                )}

                {gig.status === "Published" && (
                  <button
                    type="button"
                    onClick={() =>
                      onSuspendGig(gig, { reason: moderationReason, notes: moderationNotes })
                    }
                    className="flex-1 py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Suspend Gig</span>
                  </button>
                )}

                {(gig.status === "Suspended" || gig.status === "Rejected") && (
                  <button
                    type="button"
                    onClick={() => onRestoreGig(gig)}
                    className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Gig</span>
                  </button>
                )}

                {gig.status === "Pending" && (
                  <button
                    type="button"
                    onClick={() =>
                      onRejectGig(gig, { reason: moderationReason, notes: moderationNotes })
                    }
                    className="py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/90 shrink-0 space-y-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onViewPublicGig(gig)}
              className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:bg-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              <span>Public Page</span>
            </button>

            <button
              type="button"
              onClick={() => onEditGig(gig)}
              className="py-2 px-3 rounded-xl border border-slate-200 hover:bg-white text-slate-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={() => onDeleteGig(gig)}
              className="py-2 px-3 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
