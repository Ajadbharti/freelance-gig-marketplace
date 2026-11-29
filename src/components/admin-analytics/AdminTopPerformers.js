"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Trophy,
  Star,
  DollarSign,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Layers,
  Award,
  Sparkles,
} from "lucide-react";
import {
  TOP_FREELANCERS_DATA,
  TOP_GIGS_DATA,
  POPULAR_CATEGORIES_DATA,
} from "./analyticsData";

export default function AdminTopPerformers({
  onViewFreelancer,
  onViewGig,
}) {
  const [activeTab, setActiveTab] = useState("freelancers"); // 'freelancers' | 'gigs' | 'categories'

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs space-y-6">
      {/* Header and Section Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100 shadow-2xs">
              <Trophy className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline">
              Marketplace Leaderboards & Top Performers
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Top earning talent, high-converting service listings, and dominant marketplace sectors.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 bg-slate-100/90 rounded-2xl shrink-0 self-start sm:self-center overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveTab("freelancers")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === "freelancers"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Award className="w-3.5 h-3.5 text-violet-600" />
            <span>Top Freelancers</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("gigs")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === "gigs"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Top Performing Gigs</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("categories")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === "categories"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-cyan-600" />
            <span>Popular Categories</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Top Freelancers */}
      {activeTab === "freelancers" && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-1">Freelancer</th>
                <th className="pb-3 px-3">Category</th>
                <th className="pb-3 px-3 text-center">Completed Orders</th>
                <th className="pb-3 px-3 text-center">Rating</th>
                <th className="pb-3 px-3 text-right">Total Earnings</th>
                <th className="pb-3 pr-1 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TOP_FREELANCERS_DATA.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No specialists ranked yet. Top freelancers will be featured here as client orders are delivered.
                  </td>
                </tr>
              ) : (
                TOP_FREELANCERS_DATA.map((fl, idx) => (
                  <tr
                    key={fl.id}
                    className="hover:bg-slate-50/70 transition-colors group"
                  >
                  <td className="py-3.5 pl-1">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-200">
                        <Image
                          src={fl.avatar}
                          alt={fl.name}
                          fill
                          className="object-cover"
                        />
                        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-violet-600 text-white text-[9px] font-black flex items-center justify-center">
                          #{idx + 1}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-slate-900 text-sm">
                            {fl.name}
                          </span>
                          <span
                            className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${fl.badgeColor}`}
                          >
                            {fl.badge}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {fl.title}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-3">
                    <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-lg">
                      {fl.category}
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-center">
                    <span className="font-black text-slate-900 font-headline text-sm">
                      {fl.completedOrders}
                    </span>
                    <span className="text-[10px] text-slate-400 block font-medium">
                      orders
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-center">
                    <div className="inline-flex items-center gap-1 font-bold text-slate-900 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                      <span>{fl.rating.toFixed(2)}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      ({fl.reviewsCount} reviews)
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-right">
                    <span className="font-black text-slate-900 font-headline text-sm">
                      {fl.earnings}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-semibold block">
                      {fl.responseRate} resp rate
                    </span>
                  </td>

                  <td className="py-3.5 pr-1 text-right">
                    <button
                      type="button"
                      onClick={() => onViewFreelancer && onViewFreelancer(fl)}
                      className="px-2.5 py-1.5 rounded-lg bg-violet-50 text-violet-700 hover:bg-violet-100 text-xs font-bold transition cursor-pointer"
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Top Performing Gigs */}
      {activeTab === "gigs" && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-1">Gig Information</th>
                <th className="pb-3 px-3">Freelancer</th>
                <th className="pb-3 px-3">Category</th>
                <th className="pb-3 px-3 text-center">Orders</th>
                <th className="pb-3 px-3 text-center">Rating</th>
                <th className="pb-3 pr-1 text-right">Total Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TOP_GIGS_DATA.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No gigs ranked yet. High-converting services will appear here once orders are placed.
                  </td>
                </tr>
              ) : (
                TOP_GIGS_DATA.map((gig, idx) => (
                  <tr
                    key={gig.id}
                    className="hover:bg-slate-50/70 transition-colors group"
                  >
                  <td className="py-3.5 pl-1 max-w-xs">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-200 shadow-2xs">
                        <Image
                          src={gig.thumbnail}
                          alt={gig.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.2 rounded">
                            #{idx + 1}
                          </span>
                          <span className="font-bold text-slate-900 line-clamp-1 group-hover:text-violet-700 transition">
                            {gig.title}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {gig.id}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="relative w-6 h-6 rounded-full overflow-hidden shrink-0 border border-slate-200">
                        <Image
                          src={gig.freelancerAvatar}
                          alt={gig.freelancer}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="font-semibold text-slate-800">
                        {gig.freelancer}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-3">
                    <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-lg">
                      {gig.category}
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-center">
                    <span className="font-black text-slate-900 font-headline text-sm">
                      {gig.orders}
                    </span>
                    <span className="text-[10px] text-slate-400 block font-medium">
                      completed
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-center">
                    <div className="inline-flex items-center gap-1 font-bold text-slate-900 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                      <span>{gig.rating.toFixed(2)}</span>
                    </div>
                  </td>

                  <td className="py-3.5 pr-1 text-right">
                    <span className="font-black text-slate-900 font-headline text-sm">
                      {gig.revenue}
                    </span>
                    <span className="text-[10px] text-slate-400 block font-medium">
                      gross volume
                    </span>
                  </td>
                </tr>
              ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Popular Categories */}
      {activeTab === "categories" && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-1">Category Name</th>
                <th className="pb-3 px-3 text-center">Active Gigs</th>
                <th className="pb-3 px-3 text-center">Total Orders</th>
                <th className="pb-3 px-3">Marketplace Activity Share</th>
                <th className="pb-3 pr-1 text-right">YoY Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {POPULAR_CATEGORIES_DATA.map((cat, idx) => (
                <tr
                  key={cat.id}
                  className="hover:bg-slate-50/70 transition-colors group"
                >
                  <td className="py-3.5 pl-1">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center border border-slate-200">
                        {idx + 1}
                      </span>
                      <div>
                        <span className="font-bold text-slate-900 text-sm">
                          {cat.name}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-mono">
                          /{cat.slug}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-3 text-center">
                    <span className="font-black text-slate-900 font-headline text-sm">
                      {cat.totalGigs.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-400 block font-medium">
                      listings
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-center">
                    <span className="font-black text-slate-900 font-headline text-sm">
                      {cat.totalOrders.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-400 block font-medium">
                      orders
                    </span>
                  </td>

                  <td className="py-3.5 px-3 min-w-[200px]">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mb-1">
                      <span>Share of Activity</span>
                      <span className="font-bold text-slate-900">
                        {cat.activityPercentage}%
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${cat.color}`}
                        style={{ width: `${cat.activityPercentage * 2.2}%` }}
                      />
                    </div>
                  </td>

                  <td className="py-3.5 pr-1 text-right">
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <TrendingUp className="w-3 h-3" />
                      {cat.growthRate}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
