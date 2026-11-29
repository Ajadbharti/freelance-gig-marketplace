"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  MoreVertical,
  Eye,
  Edit3,
  Copy,
  Trash2,
  ExternalLink,
  Star,
  Clock,
  CheckCircle2,
  AlertCircle,
  PauseCircle,
  FileEdit,
  ShieldAlert,
} from "lucide-react";
import { STATUS_CONFIG, getValidActionsForStatus } from "./gigsData";

export default function GigsTable({
  gigs = [],
  onPreview,
  onDuplicate,
  onDelete,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);

  // Close actions menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggleMenu(id, e) {
    e.stopPropagation();
    setOpenMenuId((prev) => (prev === id ? null : id));
  }

  function renderStatusBadge(status, reason) {
    const config = STATUS_CONFIG[status] || STATUS_CONFIG.Draft;

    return (
      <div className="flex flex-col gap-1 items-start">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${config.bg} ${config.text} ${config.border}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
          <span>{config.label}</span>
        </span>
        {reason && (
          <span
            title={reason}
            className="text-[10px] text-rose-600 max-w-[150px] truncate block italic cursor-help"
          >
            {reason}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      ref={menuRef}
      className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-sans">
            <tr>
              <th className="py-3.5 pl-6 pr-3">Service / Gig</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-3">Price</th>
              <th className="py-3.5 px-3">Orders</th>
              <th className="py-3.5 px-3">Views</th>
              <th className="py-3.5 px-3">Rating</th>
              <th className="py-3.5 px-3">Created</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 pl-3 pr-6 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {gigs.map((gig) => {
              const validActions = getValidActionsForStatus(gig.status);
              const isMenuOpen = openMenuId === gig.id;

              return (
                <tr
                  key={gig.id}
                  className="hover:bg-slate-50/60 transition-colors group"
                >
                  {/* Gig Thumbnail & Title */}
                  <td className="py-4 pl-6 pr-3">
                    <div className="flex items-center gap-3 max-w-xs sm:max-w-sm">
                      <div className="relative h-12 w-12 rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
                        <img
                          src={gig.cover}
                          alt={gig.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onPreview(gig)}
                          className="text-left font-semibold text-slate-900 line-clamp-2 leading-snug hover:text-violet-600 transition cursor-pointer"
                        >
                          {gig.title}
                        </button>
                        <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                          ID: {gig.id} · {gig.deliveryDays}d delivery
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700">
                      {gig.category}
                    </span>
                  </td>

                  {/* Starting Price */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span className="font-headline font-extrabold text-slate-900 text-sm">
                      ${gig.startingPrice}
                    </span>
                  </td>

                  {/* Total Orders */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span
                      className={`font-mono font-bold ${
                        gig.orders > 0 ? "text-emerald-700" : "text-slate-400"
                      }`}
                    >
                      {gig.orders}
                    </span>
                  </td>

                  {/* Views */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span className="font-mono text-slate-600 font-medium">
                      {gig.views.toLocaleString()}
                    </span>
                  </td>

                  {/* Rating */}
                  <td className="py-4 px-3 whitespace-nowrap">
                    {gig.rating > 0 ? (
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-slate-900 text-xs">
                          {gig.rating.toFixed(1)}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          ({gig.reviewsCount})
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 font-medium italic">
                        New
                      </span>
                    )}
                  </td>

                  {/* Creation Date */}
                  <td className="py-4 px-3 whitespace-nowrap text-xs text-slate-500 font-mono">
                    {gig.createdAt}
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    {renderStatusBadge(gig.status, gig.rejectionReason)}
                  </td>

                  {/* Actions Menu */}
                  <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap relative">
                    <div className="inline-flex items-center gap-1 justify-end">
                      {/* Quick Edit shortcut if valid */}
                      {validActions.includes("edit") && (
                        <Link
                          href={`/dashboard/freelancer/gigs/new?edit=${gig.id}`}
                          className="p-1.5 rounded-xl text-slate-500 hover:text-violet-600 hover:bg-violet-50 transition"
                          title="Edit Gig"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </Link>
                      )}

                      {/* Quick Preview shortcut */}
                      {validActions.includes("preview") && (
                        <button
                          type="button"
                          onClick={() => onPreview(gig)}
                          className="p-1.5 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition cursor-pointer"
                          title="Preview Gig"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Three-dots Menu Trigger */}
                      <button
                        type="button"
                        onClick={(e) => toggleMenu(gig.id, e)}
                        className={`p-1.5 rounded-xl transition cursor-pointer ${
                          isMenuOpen
                            ? "bg-violet-100 text-violet-700"
                            : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                        }`}
                        aria-label="More actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Popover Actions Dropdown */}
                    {isMenuOpen && (
                      <div className="absolute right-6 top-12 w-48 rounded-2xl bg-white border border-slate-200 shadow-xl p-1.5 z-40 text-left animate-in fade-in zoom-in-95 duration-150">
                        {/* 1. View Gig (if published or approved) */}
                        {validActions.includes("view") && (
                          <Link
                            href="/gigs/details"
                            onClick={() => setOpenMenuId(null)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition"
                          >
                            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                            <span>View Gig</span>
                          </Link>
                        )}

                        {/* 2. Preview Gig */}
                        {validActions.includes("preview") && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onPreview(gig);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-400" />
                            <span>Preview Gig</span>
                          </button>
                        )}

                        {/* 3. Edit Gig */}
                        {validActions.includes("edit") && (
                          <Link
                            href={`/dashboard/freelancer/gigs/new?edit=${gig.id}`}
                            onClick={() => setOpenMenuId(null)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                            <span>Edit Gig</span>
                          </Link>
                        )}

                        {/* 4. Duplicate Gig */}
                        {validActions.includes("duplicate") && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onDuplicate(gig);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Duplicate Gig</span>
                          </button>
                        )}

                        {/* 5. Delete Gig */}
                        {validActions.includes("delete") && (
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onDelete(gig);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer border-t border-slate-100 mt-1 pt-2"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                            <span>Delete Gig</span>
                          </button>
                        )}
                      </div>
                    )}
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
