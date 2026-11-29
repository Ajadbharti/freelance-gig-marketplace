"use client";

import { useState, useRef, useEffect } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  ExternalLink,
  MessageSquare,
  MoreVertical,
  RotateCcw,
  Shield,
  Star,
  ThumbsDown,
  ThumbsUp,
  User,
  X,
  XCircle,
} from "lucide-react";

export default function AdminApprovalsTable({
  submissions,
  onReviewGig,
  onQuickApprove,
  onQuickReject,
  onRequestChanges,
  onViewFreelancer,
}) {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function getStatusBadge(status) {
    switch (status) {
      case "Approved":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            <CheckCircle2 className="w-2.5 h-2.5" />
            Approved
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200/60">
            <Clock className="w-2.5 h-2.5" />
            Pending Review
          </span>
        );
      case "Rejected":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/60">
            <XCircle className="w-2.5 h-2.5" />
            Rejected
          </span>
        );
      case "Changes Requested":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200/60">
            <RotateCcw className="w-2.5 h-2.5" />
            Changes Requested
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-600">
            {status}
          </span>
        );
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          {/* Table Header */}
          <thead className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold text-slate-600 uppercase tracking-wider select-none">
            <tr>
              <th className="py-3.5 px-4 sm:px-6">Gig Thumbnail</th>
              <th className="py-3.5 px-4">Gig Title</th>
              <th className="py-3.5 px-4">Freelancer</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-3 text-right">Starting Price</th>
              <th className="py-3.5 px-4">Submitted Date</th>
              <th className="py-3.5 px-4">Review Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {submissions.map((sub) => {
              const isDropdownOpen = openDropdownId === sub.id;

              return (
                <tr
                  key={sub.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* 1. Gig Thumbnail */}
                  <td className="py-3.5 px-4 sm:px-6">
                    <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-slate-100 ring-1 ring-slate-200 shrink-0">
                      <img
                        src={sub.coverImage}
                        alt={sub.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                      />
                    </div>
                  </td>

                  {/* 2. Gig Title */}
                  <td className="py-3.5 px-4 max-w-[280px]">
                    <div>
                      <button
                        type="button"
                        onClick={() => onReviewGig(sub)}
                        className="font-bold text-slate-900 hover:text-violet-600 transition line-clamp-2 text-left cursor-pointer leading-snug"
                        title={sub.title}
                      >
                        {sub.title}
                      </button>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-[10px] text-slate-400">
                          {sub.id} • {sub.gigId}
                        </span>
                        {sub.tags && (
                          <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-semibold">
                            {sub.tags[0]}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* 3. Freelancer */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={sub.freelancer.avatar}
                        alt={sub.freelancer.name}
                        className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewFreelancer(sub.freelancer)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition truncate text-xs text-left cursor-pointer block"
                        >
                          {sub.freelancer.name}
                        </button>
                        <span className="text-[10px] text-violet-700 font-semibold block truncate">
                          {sub.freelancer.level} • ★ {sub.freelancer.rating}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 4. Category */}
                  <td className="py-3.5 px-4">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-md bg-violet-50 text-violet-700 font-bold text-[10px]">
                        {sub.category}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                        {sub.subcategory}
                      </p>
                    </div>
                  </td>

                  {/* 5. Package Price */}
                  <td className="py-3.5 px-3 text-right">
                    <div>
                      <span className="font-extrabold text-slate-900 text-xs sm:text-sm">
                        ${sub.startingPrice}
                      </span>
                      <p className="text-[10px] text-slate-400">Basic Tier</p>
                    </div>
                  </td>

                  {/* 6. Submitted Date */}
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    <div>
                      <p className="text-slate-700 font-medium">{sub.submittedTimestamp}</p>
                      {sub.reviewedDate ? (
                        <p className="text-[10px] text-emerald-600 font-semibold">
                          Reviewed: {sub.reviewedDate}
                        </p>
                      ) : (
                        <p className="text-[10px] text-slate-400">Awaiting Super Admin</p>
                      )}
                    </div>
                  </td>

                  {/* 7. Review Status */}
                  <td className="py-3.5 px-4">
                    <div className="space-y-1">
                      {getStatusBadge(sub.status)}
                      {sub.reviewer && (
                        <span className="text-[10px] text-slate-400 block truncate max-w-[130px]">
                          By {sub.reviewer}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 8. Actions */}
                  <td className="py-3.5 px-4 text-right relative">
                    <div className="flex items-center justify-end gap-1.5">
                      {/* Detailed Review Button */}
                      <button
                        type="button"
                        onClick={() => onReviewGig(sub)}
                        className="px-2.5 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 font-bold text-xs flex items-center gap-1 transition cursor-pointer"
                        title="Open submission review dossier"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Review</span>
                      </button>

                      {/* Quick Approve (if pending) */}
                      {sub.status === "Pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() => onQuickApprove(sub)}
                            className="p-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition cursor-pointer"
                            title="Quick Approve"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onQuickReject(sub)}
                            className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 transition cursor-pointer"
                            title="Quick Reject"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}

                      {/* Dropdown Menu Trigger */}
                      <div className="inline-block text-left" ref={isDropdownOpen ? dropdownRef : null}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenDropdownId(isDropdownOpen ? null : sub.id)
                          }
                          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {isDropdownOpen && (
                          <div className="absolute right-4 mt-1 w-48 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150 text-left">
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onReviewGig(sub);
                              }}
                              className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-400" />
                              <span>Inspect Dossier</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onRequestChanges(sub);
                              }}
                              className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 font-semibold cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
                              <span>Request Changes</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onViewFreelancer(sub.freelancer);
                              }}
                              className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold cursor-pointer"
                            >
                              <User className="w-3.5 h-3.5 text-slate-400" />
                              <span>Freelancer Profile</span>
                            </button>
                          </div>
                        )}
                      </div>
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
