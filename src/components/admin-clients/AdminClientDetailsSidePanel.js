"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  Building2,
  Calendar,
  CheckCircle2,
  DollarSign,
  Edit3,
  ExternalLink,
  History,
  Lock,
  Mail,
  MapPin,
  Phone,
  Shield,
  ShieldAlert,
  ShoppingBag,
  Star,
  Unlock,
  X,
} from "lucide-react";

export default function AdminClientDetailsSidePanel({
  client,
  onClose,
  onManageAsClient,
  onEditProfile,
  onViewOrderHistory,
  onTriggerSuspend,
  onTriggerReactivate,
  onTriggerBlock,
  onTriggerUnblock,
}) {
  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'orders' | 'saved' | 'reviews'

  if (!client) return null;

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
              {client.id}
            </span>
            <span className="text-xs font-bold text-slate-500">Client Profile Dossier</span>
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
                src={client.avatar}
                alt={client.name}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-white shadow-sm"
              />
              <span
                className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full ring-2 ring-white ${
                  client.accountStatus === "Active"
                    ? "bg-emerald-500"
                    : client.accountStatus === "Suspended"
                    ? "bg-amber-500"
                    : "bg-rose-500"
                }`}
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-headline font-extrabold text-slate-900 text-base sm:text-lg">
                  {client.name}
                </h3>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    client.accountStatus === "Active"
                      ? "bg-emerald-100 text-emerald-800"
                      : client.accountStatus === "Suspended"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-rose-100 text-rose-800"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      client.accountStatus === "Active"
                        ? "bg-emerald-500"
                        : client.accountStatus === "Suspended"
                        ? "bg-amber-500"
                        : "bg-rose-500"
                    }`}
                  />
                  {client.accountStatus}
                </span>
              </div>

              <p className="text-xs font-semibold text-violet-700 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>{client.company}</span>
              </p>

              <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-0.5 flex-wrap">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  {client.location}
                </span>
                <span>•</span>
                <span>Joined {client.joinedDate}</span>
                <span>•</span>
                <span className="text-slate-600 font-bold">{client.totalOrders} total orders</span>
              </div>
            </div>
          </div>

          {/* SECURE SUPER ADMIN ACTION: Manage as Client */}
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
              Inspect this client&apos;s active orders, escrow holdings, and checkout transactions in a secure, audit-logged read-only sandbox.
            </p>

            <button
              type="button"
              onClick={() => onManageAsClient(client)}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-violet-50 text-violet-900 font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
            >
              <Shield className="w-4 h-4 text-violet-600" />
              <span>Manage as Client (Read-Only Mode)</span>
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
              Overview & Spending
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer flex items-center gap-1 ${
                activeTab === "orders"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>Recent Orders</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                {client.recentOrderActivity.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("saved")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer flex items-center gap-1 ${
                activeTab === "saved"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <span>Saved Gigs</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                {client.savedGigs.length}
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
              <span>Reviews Given</span>
              <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                {client.recentReviews.length}
              </span>
            </button>
          </div>

          {/* TAB 1: OVERVIEW & SPENDING */}
          {activeTab === "overview" && (
            <div className="space-y-5">
              {/* Spending Summary Cards */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Spending Summary
                </h4>
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">
                      Total Spent
                    </p>
                    <p className="text-sm font-black text-slate-900 mt-0.5">
                      {client.spending.formattedTotal}
                    </p>
                  </div>
                  <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-100 text-center">
                    <p className="text-[10px] text-amber-700 font-semibold uppercase">
                      In Escrow
                    </p>
                    <p className="text-sm font-black text-amber-800 mt-0.5">
                      {client.spending.formattedInEscrow}
                    </p>
                  </div>
                  <div className="bg-violet-50/70 p-3 rounded-xl border border-violet-100 text-center">
                    <p className="text-[10px] text-violet-700 font-semibold uppercase">
                      Avg Order
                    </p>
                    <p className="text-sm font-black text-violet-800 mt-0.5">
                      {client.spending.formattedAvg}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Status Breakdown */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Order Metrics Breakdown
                  </h4>
                  <button
                    type="button"
                    onClick={() => onViewOrderHistory(client)}
                    className="text-xs text-violet-700 hover:underline font-semibold cursor-pointer"
                  >
                    View All Orders
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">Total</span>
                    <p className="text-base font-bold text-slate-900 mt-0.5">
                      {client.totalOrders}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-center">
                    <span className="text-[10px] text-blue-700 uppercase font-semibold">Active</span>
                    <p className="text-base font-bold text-blue-800 mt-0.5">
                      {client.activeOrders}
                    </p>
                  </div>
                  <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 text-center">
                    <span className="text-[10px] text-emerald-700 uppercase font-semibold">Completed</span>
                    <p className="text-base font-bold text-emerald-800 mt-0.5">
                      {client.completedOrders}
                    </p>
                  </div>
                  <div className="p-3 bg-rose-50/60 rounded-xl border border-rose-100 text-center">
                    <span className="text-[10px] text-rose-700 uppercase font-semibold">Cancelled</span>
                    <p className="text-base font-bold text-rose-800 mt-0.5">
                      {client.cancelledOrders}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Contact Dossier
                </h4>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      Email Address
                    </span>
                    <span className="font-semibold text-slate-900">{client.email}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      Phone Number
                    </span>
                    <span className="font-semibold text-slate-900">{client.phone}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      Billing Country & State
                    </span>
                    <span className="font-semibold text-slate-900">{client.location}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RECENT ORDERS ACTIVITY */}
          {activeTab === "orders" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Recent Order Transactions
                </h4>
                <button
                  type="button"
                  onClick={() => onViewOrderHistory(client)}
                  className="text-xs text-violet-700 hover:underline font-semibold cursor-pointer"
                >
                  Full Ledger
                </button>
              </div>

              {client.recentOrderActivity.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  No recent order transactions on record.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {client.recentOrderActivity.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-3.5 rounded-xl border border-slate-200/90 hover:border-violet-200 bg-white hover:bg-violet-50/20 transition space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-violet-700">
                          {ord.id}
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

                      <h5 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug">
                        {ord.gigTitle}
                      </h5>

                      <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                        <div className="flex items-center gap-2">
                          <img
                            src={ord.freelancerAvatar}
                            alt={ord.freelancerName}
                            className="w-5 h-5 rounded-full object-cover"
                          />
                          <span className="text-slate-700 font-semibold">
                            {ord.freelancerName}
                          </span>
                        </div>
                        <span className="font-black text-slate-900">${ord.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SAVED GIGS */}
          {activeTab === "saved" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Bookmarked Marketplace Gigs
                </h4>
                <span className="text-xs text-slate-500 font-semibold">
                  {client.savedGigs.length} Saved
                </span>
              </div>

              {client.savedGigs.length === 0 ? (
                <div className="p-6 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <Bookmark className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">
                    This client has not saved any gigs yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {client.savedGigs.map((gig) => (
                    <div
                      key={gig.id}
                      className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-violet-700 bg-violet-100/70 px-2 py-0.5 rounded">
                          {gig.category}
                        </span>
                        <span className="text-xs font-black text-slate-900">
                          Starting at ${gig.startingPrice}
                        </span>
                      </div>
                      <h5 className="font-bold text-slate-900 text-xs">
                        {gig.title}
                      </h5>
                      <p className="text-[11px] text-slate-500">
                        By {gig.freelancerName} • ★ {gig.rating}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: REVIEWS GIVEN */}
          {activeTab === "reviews" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Reviews & Feedback Given
                </h4>
                <span className="text-xs text-slate-500 font-semibold">
                  {client.recentReviews.length} Reviews
                </span>
              </div>

              {client.recentReviews.length === 0 ? (
                <div className="p-6 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <Star className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">
                    No public reviews left by this client yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {client.recentReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-amber-500">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < Math.floor(rev.rating)
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-slate-300"
                              }`}
                            />
                          ))}
                          <span className="text-xs font-bold text-slate-900 ml-1">
                            {rev.rating.toFixed(1)}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400">{rev.date}</span>
                      </div>

                      <p className="text-xs text-slate-700 italic">
                        &ldquo;{rev.comment}&rdquo;
                      </p>

                      <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
                        Specialist: <strong className="text-slate-800">{rev.freelancerName}</strong> ({rev.gigTitle})
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/90 shrink-0 space-y-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEditProfile(client)}
              className="flex-1 py-2 px-3 rounded-xl border border-slate-200 hover:bg-white text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
              <span>Edit Profile</span>
            </button>

            {client.accountStatus === "Active" ? (
              <button
                type="button"
                onClick={() => onTriggerSuspend(client)}
                className="py-2 px-3 rounded-xl border border-amber-200 hover:bg-amber-50 text-amber-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-amber-600" />
                <span>Suspend</span>
              </button>
            ) : client.accountStatus === "Suspended" ? (
              <button
                type="button"
                onClick={() => onTriggerReactivate(client)}
                className="py-2 px-3 rounded-xl border border-emerald-200 hover:bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Reactivate</span>
              </button>
            ) : null}

            {client.accountStatus !== "Blocked" ? (
              <button
                type="button"
                onClick={() => onTriggerBlock(client)}
                className="py-2 px-3 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                <span>Block</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onTriggerUnblock(client)}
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
