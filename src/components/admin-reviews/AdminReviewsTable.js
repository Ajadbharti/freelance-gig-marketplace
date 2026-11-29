"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  MoreVertical,
  RotateCcw,
  ShieldAlert,
  Star,
  Trash2,
  User,
} from "lucide-react";

export default function AdminReviewsTable({
  reviews,
  onSelectReview,
  onViewRelatedOrder,
  onViewClientProfile,
  onViewFreelancerProfile,
  onOpenModerationModal,
}) {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function renderStars(rating) {
    return (
      <div className="flex items-center gap-1">
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-3.5 h-3.5 ${
                star <= rating
                  ? "fill-amber-400 text-amber-400"
                  : "text-slate-200 fill-slate-100"
              }`}
            />
          ))}
        </div>
        <span className="font-bold text-xs text-slate-800 ml-1">{rating}.0</span>
      </div>
    );
  }

  function getStatusBadge(status, isReported) {
    if (status === "Hidden") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
          <EyeOff className="w-3 h-3 text-slate-400" />
          Hidden
        </span>
      );
    }
    if (isReported || status === "Reported") {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/80 animate-pulse">
          <Flag className="w-3 h-3 text-rose-600" />
          Reported
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
        Published
      </span>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          {/* Table Header */}
          <thead className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold text-slate-600 uppercase tracking-wider select-none">
            <tr>
              <th className="py-3.5 px-4 sm:px-5">Client</th>
              <th className="py-3.5 px-4">Freelancer</th>
              <th className="py-3.5 px-4 min-w-[200px]">Gig Listing</th>
              <th className="py-3.5 px-3">Order ID</th>
              <th className="py-3.5 px-3">Rating</th>
              <th className="py-3.5 px-4 min-w-[250px]">Review Content Preview</th>
              <th className="py-3.5 px-3">Date</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {reviews.map((rev) => {
              const isDropdownOpen = openDropdownId === rev.id;

              return (
                <tr
                  key={rev.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* 1. Client */}
                  <td className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={rev.client.avatar}
                        alt={rev.client.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewClientProfile(rev.client)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition text-xs truncate block text-left cursor-pointer"
                        >
                          {rev.client.name}
                        </button>
                        <span className="text-[10px] text-slate-400 truncate block">
                          {rev.client.company || rev.client.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 2. Freelancer */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={rev.freelancer.avatar}
                        alt={rev.freelancer.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewFreelancerProfile(rev.freelancer)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition text-xs truncate block text-left cursor-pointer"
                        >
                          {rev.freelancer.name}
                        </button>
                        <span className="text-[10px] text-violet-700 font-semibold truncate block">
                          {rev.freelancer.level}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 3. Gig Listing */}
                  <td className="py-3.5 px-4 min-w-[200px]">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={rev.gig.thumbnail}
                        alt={rev.gig.title}
                        className="w-9 h-9 rounded-xl object-cover border border-slate-200 shadow-2xs shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onSelectReview(rev)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition text-xs line-clamp-1 text-left cursor-pointer"
                          title={rev.gig.title}
                        >
                          {rev.gig.title}
                        </button>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {rev.gig.category}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 4. Order ID */}
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onViewRelatedOrder(rev.orderId)}
                      className="font-mono text-xs text-slate-600 hover:text-violet-600 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>#{rev.orderId}</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-400" />
                    </button>
                  </td>

                  {/* 5. Rating */}
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    {renderStars(rev.rating)}
                  </td>

                  {/* 6. Review Preview */}
                  <td className="py-3.5 px-4 min-w-[250px]">
                    <div className="space-y-0.5">
                      <div className="font-bold text-slate-900 text-xs line-clamp-1">
                        {rev.title}
                      </div>
                      <p className="text-slate-500 text-[11px] line-clamp-1">
                        "{rev.content}"
                      </p>
                      {rev.isReported && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-rose-600 font-bold bg-rose-50 px-1.5 py-0.5 rounded">
                          <Flag className="w-2.5 h-2.5" />
                          Flagged: {rev.reportDetails?.reasonCategory || "Pending Review"}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 7. Date */}
                  <td className="py-3.5 px-3 whitespace-nowrap text-xs text-slate-600">
                    {rev.date}
                  </td>

                  {/* 8. Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getStatusBadge(rev.status, rev.isReported)}
                  </td>

                  {/* 9. Actions */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1 relative">
                      {/* Direct View Review Details Button */}
                      <button
                        type="button"
                        onClick={() => onSelectReview(rev)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-violet-700 hover:bg-violet-50 transition cursor-pointer"
                        title="View Full Review & Moderation"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* 3-Dots Dropdown Toggle */}
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdownId(isDropdownOpen ? null : rev.id)
                        }
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                        title="More actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {isDropdownOpen && (
                        <div
                          ref={dropdownRef}
                          className="absolute right-0 top-full mt-1 w-56 rounded-2xl bg-white shadow-xl border border-slate-200/90 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150 text-left"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onSelectReview(rev);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-violet-600" />
                            <span>View Review Details</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewRelatedOrder(rev.orderId);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                            <span>View Related Order</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewClientProfile(rev.client);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <User className="w-3.5 h-3.5 text-slate-500" />
                            <span>View Client Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewFreelancerProfile(rev.freelancer);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <Star className="w-3.5 h-3.5 text-amber-500" />
                            <span>View Freelancer Profile</span>
                          </button>

                          <div className="my-1 border-t border-slate-100" />

                          {/* Moderation Actions */}
                          {rev.status !== "Hidden" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onOpenModerationModal(rev, "hide");
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                            >
                              <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                              <span>Hide Review</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onOpenModerationModal(rev, "restore");
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Restore Review</span>
                            </button>
                          )}

                          {rev.isReported && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onOpenModerationModal(rev, "resolve");
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-50 transition cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
                              <span>Mark Report as Resolved</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onOpenModerationModal(rev, "remove");
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                            <span>Remove Review (Policy Violation)</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
