"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Edit3,
  ExternalLink,
  Globe,
  Languages,
  Lock,
  Mail,
  MapPin,
  Package,
  Phone,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Star,
  Unlock,
  UserCheck,
  X,
} from "lucide-react";

export default function AdminFreelancerDetailsSidePanel({
  freelancer,
  onClose,
  onManageAsFreelancer,
  onEditProfile,
  onTriggerSuspend,
  onTriggerReactivate,
  onTriggerBlock,
  onTriggerUnblock,
  onViewGigs,
  onViewOrders,
}) {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'gigs' | 'portfolio' | 'reviews'

  if (!freelancer) return null;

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
              {freelancer.id}
            </span>
            <span className="text-xs font-bold text-slate-500">Freelancer Dossier</span>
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
          {/* Top Profile Card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-slate-50/80 rounded-2xl p-4 border border-slate-200/80">
            <div className="relative shrink-0">
              <img
                src={freelancer.avatar}
                alt={freelancer.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white shadow-sm"
              />
              <span
                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full ring-2 ring-white ${
                  freelancer.accountStatus === "Active"
                    ? "bg-emerald-500"
                    : freelancer.accountStatus === "Suspended"
                    ? "bg-amber-500"
                    : "bg-rose-500"
                }`}
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-headline font-extrabold text-slate-900 text-base sm:text-lg">
                  {freelancer.name}
                </h3>
                {freelancer.verificationStatus === "Verified" ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[10px] font-bold">
                    <ShieldCheck className="w-3 h-3 text-violet-700" />
                    Verified
                  </span>
                ) : freelancer.verificationStatus === "Pending" ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                    <Clock className="w-3 h-3 text-blue-700" />
                    KYC Pending
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">
                    Unverified
                  </span>
                )}
              </div>

              <p className="text-xs font-semibold text-violet-700 leading-tight">
                {freelancer.title}
              </p>

              <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-0.5 flex-wrap">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  {freelancer.location}
                </span>
                <span>•</span>
                <span>Joined {freelancer.joinedDate}</span>
                <span>•</span>
                <span className="text-slate-600 font-bold">${freelancer.hourlyRate}/hr</span>
              </div>
            </div>
          </div>

          {/* Profile Completion Bar */}
          <div className="bg-white rounded-xl border border-slate-200/90 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">Profile Completion</span>
              <span className="font-extrabold text-violet-700">
                {freelancer.profileCompletion}%
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  freelancer.profileCompletion === 100
                    ? "bg-emerald-500"
                    : freelancer.profileCompletion >= 80
                    ? "bg-violet-600"
                    : "bg-amber-500"
                }`}
                style={{ width: `${freelancer.profileCompletion}%` }}
              />
            </div>
          </div>

          {/* SECURE SUPER ADMIN ACTION: Manage as Freelancer */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-md shadow-violet-600/20 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-white/20 backdrop-blur-xs flex items-center justify-center">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-black tracking-wide uppercase">
                  Super Admin Governance
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/20 font-bold">
                ROOT PRIVILEGES
              </span>
            </div>

            <p className="text-xs text-violet-100 leading-relaxed">
              Inspect this freelancer&apos;s active orders, deliverable queues, and payout balances in a strictly isolated, audit-logged read-only sandbox.
            </p>

            <button
              type="button"
              onClick={() => onManageAsFreelancer(freelancer)}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-violet-50 text-violet-900 font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
            >
              <Shield className="w-4 h-4 text-violet-600" />
              <span>Manage as Freelancer (Read-Only Mode)</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-violet-500" />
            </button>
            <p className="text-[10px] text-violet-200 text-center italic">
              Zero credential delegation. Super Admin session remains untouched.
            </p>
          </div>

          {/* Navigation Tabs inside Panel */}
          <div className="flex border-b border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer ${
                activeTab === "overview"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Overview & Bio
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("gigs")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer flex items-center gap-1 ${
                activeTab === "gigs"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>Published Gigs</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                {freelancer.totalGigs}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("portfolio")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer flex items-center gap-1 ${
                activeTab === "portfolio"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>Portfolio</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                {freelancer.portfolioProjects.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reviews")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer flex items-center gap-1 ${
                activeTab === "reviews"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>Reviews</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                {freelancer.totalReviews}
              </span>
            </button>
          </div>

          {/* TAB 1: OVERVIEW & BIO */}
          {activeTab === "overview" && (
            <div className="space-y-5">
              {/* Bio */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Professional Bio
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  {freelancer.bio}
                </p>
              </div>

              {/* Earnings Summary (3 Mini Cards) */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Earnings Summary
                </h4>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">
                      Total Earned
                    </p>
                    <p className="text-sm font-black text-slate-900 mt-0.5">
                      {freelancer.earnings.formattedTotal}
                    </p>
                  </div>
                  <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-100 text-center">
                    <p className="text-[10px] text-amber-700 font-semibold uppercase">
                      In Escrow
                    </p>
                    <p className="text-sm font-black text-amber-800 mt-0.5">
                      {freelancer.earnings.formattedInEscrow}
                    </p>
                  </div>
                  <div className="bg-emerald-50/70 p-3 rounded-xl border border-emerald-100 text-center">
                    <p className="text-[10px] text-emerald-700 font-semibold uppercase">
                      Available Payout
                    </p>
                    <p className="text-sm font-black text-emerald-800 mt-0.5">
                      {freelancer.earnings.formattedAvailable}
                    </p>
                  </div>
                </div>
              </div>

              {/* Orders Performance */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Orders Performance
                  </h4>
                  <button
                    type="button"
                    onClick={() => onViewOrders(freelancer)}
                    className="text-xs text-violet-700 hover:underline font-semibold cursor-pointer"
                  >
                    View All Orders
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[11px] text-slate-500">Completed Orders</span>
                    <p className="text-base font-bold text-slate-900 mt-0.5">
                      {freelancer.completedOrders}
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[11px] text-slate-500">Active In-Progress</span>
                    <p className="text-base font-bold text-slate-900 mt-0.5">
                      {freelancer.activeOrders}
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[11px] text-slate-500">Average Rating</span>
                    <p className="text-base font-bold text-amber-600 mt-0.5 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {freelancer.averageRating > 0 ? freelancer.averageRating.toFixed(2) : "N/A"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills & Tags */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Verified Skills
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {freelancer.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-100 text-xs font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Spoken Languages */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Languages
                </h4>
                <div className="space-y-1.5">
                  {freelancer.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between text-xs py-1.5 px-3 bg-slate-50 rounded-xl border border-slate-100"
                    >
                      <span className="font-bold text-slate-800 flex items-center gap-1.5">
                        <Languages className="w-3.5 h-3.5 text-slate-400" />
                        {lang.name}
                      </span>
                      <span className="text-slate-500">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Direct Contact
                </h4>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between py-1.5 px-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      Email Address
                    </span>
                    <span className="font-semibold text-slate-900">{freelancer.email}</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 px-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      Phone Number
                    </span>
                    <span className="font-semibold text-slate-900">{freelancer.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PUBLISHED GIGS */}
          {activeTab === "gigs" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Active Marketplace Offerings
                </h4>
                <span className="text-xs text-slate-500 font-semibold">
                  {freelancer.publishedGigs.length} Services
                </span>
              </div>

              {freelancer.publishedGigs.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  No published gigs available for this freelancer.
                </p>
              ) : (
                <div className="space-y-3">
                  {freelancer.publishedGigs.map((gig) => (
                    <div
                      key={gig.id}
                      className="p-3.5 rounded-xl border border-slate-200/90 hover:border-violet-200 bg-white hover:bg-violet-50/20 transition space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md">
                          {gig.category}
                        </span>
                        <span className="text-xs font-black text-slate-900">
                          Starting at ${gig.startingPrice}
                        </span>
                      </div>

                      <h5 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug">
                        {gig.title}
                      </h5>

                      <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                        <span className="flex items-center gap-1">
                          <ShoppingBag className="w-3 h-3 text-slate-400" />
                          {gig.ordersCount} orders delivered
                        </span>
                        <span className="flex items-center gap-1 text-amber-600 font-bold">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {gig.rating}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PORTFOLIO PROJECTS */}
          {activeTab === "portfolio" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Showcase Projects
                </h4>
                <span className="text-xs text-slate-500 font-semibold">
                  {freelancer.portfolioProjects.length} Projects
                </span>
              </div>

              {freelancer.portfolioProjects.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  No showcase projects uploaded to portfolio.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {freelancer.portfolioProjects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50 hover:shadow-xs transition"
                    >
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-28 object-cover"
                      />
                      <div className="p-3 space-y-1.5">
                        <h5 className="font-bold text-slate-900 text-xs truncate">
                          {p.title}
                        </h5>
                        <div className="flex flex-wrap gap-1">
                          {p.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[9px] font-semibold bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-600"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: REVIEWS & REPUTATION */}
          {activeTab === "reviews" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-amber-50/60 rounded-2xl border border-amber-100">
                <div>
                  <h4 className="text-2xl font-black text-slate-900 font-headline">
                    {freelancer.averageRating > 0 ? freelancer.averageRating.toFixed(2) : "0.0"}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Based on {freelancer.totalReviews} verified client reviews
                  </p>
                </div>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-2 text-xs">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = freelancer.ratingDistribution[stars] || 0;
                  const pct =
                    freelancer.totalReviews > 0
                      ? Math.round((count / freelancer.totalReviews) * 100)
                      : 0;

                  return (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="w-12 text-slate-600 font-semibold">{stars} Star</span>
                      <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-amber-400 h-full rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-slate-400 font-mono">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/90 shrink-0 space-y-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEditProfile(freelancer)}
              className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:bg-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
              <span>Edit Profile</span>
            </button>

            {freelancer.accountStatus === "Active" ? (
              <button
                type="button"
                onClick={() => onTriggerSuspend(freelancer)}
                className="py-2 px-3 rounded-xl border border-amber-200 hover:bg-amber-50 text-amber-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-amber-600" />
                <span>Suspend</span>
              </button>
            ) : freelancer.accountStatus === "Suspended" ? (
              <button
                type="button"
                onClick={() => onTriggerReactivate(freelancer)}
                className="py-2 px-3 rounded-xl border border-emerald-200 hover:bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Reactivate</span>
              </button>
            ) : null}

            {freelancer.accountStatus !== "Blocked" ? (
              <button
                type="button"
                onClick={() => onTriggerBlock(freelancer)}
                className="py-2 px-3 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                <span>Block</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onTriggerUnblock(freelancer)}
                className="py-2 px-3 rounded-xl border border-emerald-200 hover:bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Unblock</span>
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
