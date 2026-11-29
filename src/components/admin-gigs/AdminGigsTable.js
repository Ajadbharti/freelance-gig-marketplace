"use client";

import { useState, useRef, useEffect } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  Eye,
  Lock,
  MoreVertical,
  Package,
  RotateCcw,
  ShieldAlert,
  ShoppingBag,
  Star,
  Trash2,
  Unlock,
  User,
  XCircle,
} from "lucide-react";

export default function AdminGigsTable({
  gigs,
  onSelectGig,
  onViewPublicGig,
  onViewFreelancerProfile,
  onEditGig,
  onPublishGig,
  onSuspendGig,
  onRestoreGig,
  onDeleteGig,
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
      case "Published":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Published
          </span>
        );
      case "Approved":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-50 text-violet-700 border border-violet-200/60">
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
      case "Draft":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
            Draft
          </span>
        );
      case "Suspended":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/60">
            <AlertTriangle className="w-2.5 h-2.5" />
            Suspended
          </span>
        );
      case "Rejected":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
            <XCircle className="w-2.5 h-2.5" />
            Rejected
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
              <th className="py-3.5 px-4 sm:px-6">Gig Image</th>
              <th className="py-3.5 px-4">Gig Title</th>
              <th className="py-3.5 px-4">Freelancer</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-3 text-right">Package Price</th>
              <th className="py-3.5 px-3 text-center">Orders</th>
              <th className="py-3.5 px-4">Rating</th>
              <th className="py-3.5 px-4">Gig Status</th>
              <th className="py-3.5 px-4">Created Date</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {gigs.map((gig) => {
              const isDropdownOpen = openDropdownId === gig.id;

              return (
                <tr
                  key={gig.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* 1. Gig Image */}
                  <td className="py-3.5 px-4 sm:px-6">
                    <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-slate-100 ring-1 ring-slate-200 shrink-0">
                      <img
                        src={gig.coverImage}
                        alt={gig.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                      />
                    </div>
                  </td>

                  {/* 2. Gig Title */}
                  <td className="py-3.5 px-4 max-w-[280px]">
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectGig(gig)}
                        className="font-bold text-slate-900 hover:text-violet-600 transition line-clamp-2 text-left cursor-pointer leading-snug"
                        title={gig.title}
                      >
                        {gig.title}
                      </button>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-[10px] text-slate-400">
                          {gig.id}
                        </span>
                        <div className="flex gap-1">
                          {gig.tags.slice(0, 2).map((t) => (
                            <span
                              key={t}
                              className="text-[9px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* 3. Freelancer */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={gig.freelancer.avatar}
                        alt={gig.freelancer.name}
                        className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewFreelancerProfile(gig.freelancer)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition truncate text-xs text-left cursor-pointer block"
                        >
                          {gig.freelancer.name}
                        </button>
                        <span className="text-[10px] text-violet-700 font-semibold block truncate">
                          {gig.freelancer.level}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 4. Category */}
                  <td className="py-3.5 px-4">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-md bg-violet-50 text-violet-700 font-bold text-[10px]">
                        {gig.category}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                        {gig.subcategory}
                      </p>
                    </div>
                  </td>

                  {/* 5. Package Price */}
                  <td className="py-3.5 px-3 text-right">
                    <div>
                      <span className="font-extrabold text-slate-900 text-xs sm:text-sm">
                        ${gig.startingPrice}
                      </span>
                      <p className="text-[10px] text-slate-400">Starting</p>
                    </div>
                  </td>

                  {/* 6. Total Orders */}
                  <td className="py-3.5 px-3 text-center">
                    <div>
                      <span className="font-bold text-slate-900 text-xs">
                        {gig.totalOrders}
                      </span>
                      {gig.activeOrders > 0 && (
                        <span className="text-[10px] text-blue-600 font-semibold block">
                          ({gig.activeOrders} active)
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 7. Rating */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-xs text-slate-900">
                          {gig.averageRating > 0 ? gig.averageRating.toFixed(2) : "New"}
                        </span>
                      </div>
                      {gig.totalReviews > 0 && (
                        <span className="text-[11px] text-slate-400">
                          ({gig.totalReviews})
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 8. Gig Status */}
                  <td className="py-3.5 px-4">{getStatusBadge(gig.status)}</td>

                  {/* 9. Created Date */}
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    <div>
                      <p className="text-slate-700 font-medium">{gig.createdDate}</p>
                      <p className="text-[10px] text-slate-400">Updated {gig.updatedDate}</p>
                    </div>
                  </td>

                  {/* 10. Actions Dropdown */}
                  <td className="py-3.5 px-4 text-right relative">
                    <div className="inline-block text-left" ref={isDropdownOpen ? dropdownRef : null}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdownId(isDropdownOpen ? null : gig.id)
                        }
                        className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                        title="Actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {isDropdownOpen && (
                        <div className="absolute right-4 mt-1 w-52 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150">
                          {/* View Gig Details */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onSelectGig(gig);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-400" />
                            <span>View Gig Details</span>
                          </button>

                          {/* View Public Gig Page */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewPublicGig(gig);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                            <span>View Public Page</span>
                          </button>

                          {/* View Freelancer Profile */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewFreelancerProfile(gig.freelancer);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <User className="w-3.5 h-3.5 text-slate-400" />
                            <span>Freelancer Profile</span>
                          </button>

                          {/* Edit Gig */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onEditGig(gig);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                            <span>Edit Gig</span>
                          </button>

                          <div className="h-px bg-slate-100 my-1" />

                          {/* Publish Gig */}
                          {gig.status !== "Published" && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onPublishGig(gig);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-emerald-700 hover:bg-emerald-50 font-bold transition cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Publish Gig</span>
                            </button>
                          )}

                          {/* Suspend Gig */}
                          {gig.status === "Published" && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onSuspendGig(gig);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-amber-700 hover:bg-amber-50 font-semibold transition cursor-pointer"
                            >
                              <Lock className="w-3.5 h-3.5 text-amber-600" />
                              <span>Suspend Gig</span>
                            </button>
                          )}

                          {/* Restore Gig */}
                          {(gig.status === "Suspended" || gig.status === "Rejected") && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onRestoreGig(gig);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-blue-700 hover:bg-blue-50 font-semibold transition cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
                              <span>Restore Gig</span>
                            </button>
                          )}

                          {/* Delete Gig */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onDeleteGig(gig);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 font-semibold transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                            <span>Delete Gig</span>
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
