"use client";

import { useState, useRef, useEffect } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Edit3,
  ExternalLink,
  Eye,
  Lock,
  MoreVertical,
  Package,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Star,
  Unlock,
  UserCheck,
} from "lucide-react";

export default function AdminFreelancersTable({
  freelancers,
  onSelectFreelancer,
  onViewDashboard,
  onViewGigs,
  onViewOrders,
  onEditProfile,
  onTriggerSuspend,
  onTriggerReactivate,
  onTriggerBlock,
  onTriggerUnblock,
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

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          {/* Table Header */}
          <thead className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold text-slate-600 uppercase tracking-wider select-none">
            <tr>
              <th className="py-3.5 px-4 sm:px-6">Freelancer</th>
              <th className="py-3.5 px-4">Contact & Location</th>
              <th className="py-3.5 px-4">Skills</th>
              <th className="py-3.5 px-3 text-center">Gigs</th>
              <th className="py-3.5 px-3 text-center">Orders</th>
              <th className="py-3.5 px-4">Rating</th>
              <th className="py-3.5 px-4 text-right">Earnings</th>
              <th className="py-3.5 px-4">Status & KYC</th>
              <th className="py-3.5 px-4">Joined</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {freelancers.map((fl) => {
              const isDropdownOpen = openDropdownId === fl.id;

              return (
                <tr
                  key={fl.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* 1. Freelancer info */}
                  <td className="py-3.5 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        <img
                          src={fl.avatar}
                          alt={fl.name}
                          className="w-10 h-10 rounded-2xl object-cover ring-2 ring-slate-100 group-hover:ring-violet-200 transition"
                        />
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-white ${
                            fl.accountStatus === "Active"
                              ? "bg-emerald-500"
                              : fl.accountStatus === "Suspended"
                              ? "bg-amber-500"
                              : "bg-rose-500"
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectFreelancer(fl)}
                            className="font-bold text-slate-900 hover:text-violet-600 transition truncate text-xs sm:text-sm text-left cursor-pointer"
                          >
                            {fl.name}
                          </button>
                          {fl.verificationStatus === "Verified" && (
                            <ShieldCheck className="w-3.5 h-3.5 text-violet-600 shrink-0" title="Verified Specialist" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate max-w-[180px]">
                          {fl.title}
                        </p>
                        <span className="font-mono text-[10px] text-slate-400">
                          {fl.id}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 2. Contact & Location */}
                  <td className="py-3.5 px-4">
                    <div className="space-y-0.5">
                      <p className="text-xs text-slate-800 font-medium truncate max-w-[170px]">
                        {fl.email}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {fl.location}
                      </p>
                    </div>
                  </td>

                  {/* 3. Skills */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {fl.skills.slice(0, 2).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-violet-50 hover:text-violet-700 text-slate-700 text-[10px] font-semibold transition"
                        >
                          {skill}
                        </span>
                      ))}
                      {fl.skills.length > 2 && (
                        <span
                          className="px-1.5 py-0.5 rounded-md bg-violet-50 text-violet-700 text-[10px] font-bold"
                          title={fl.skills.slice(2).join(", ")}
                        >
                          +{fl.skills.length - 2}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 4. Total Gigs */}
                  <td className="py-3.5 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => onViewGigs(fl)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-violet-100 text-slate-700 hover:text-violet-800 text-xs font-bold transition cursor-pointer"
                      title="View published gigs"
                    >
                      <Package className="w-3 h-3 text-slate-500" />
                      <span>{fl.totalGigs}</span>
                    </button>
                  </td>

                  {/* 5. Completed Orders */}
                  <td className="py-3.5 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => onViewOrders(fl)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800 text-xs font-bold transition cursor-pointer"
                      title="View orders ledger"
                    >
                      <ShoppingBag className="w-3 h-3 text-slate-500" />
                      <span>{fl.completedOrders}</span>
                    </button>
                  </td>

                  {/* 6. Rating */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-xs text-slate-900">
                          {fl.averageRating > 0 ? fl.averageRating.toFixed(2) : "New"}
                        </span>
                      </div>
                      {fl.totalReviews > 0 && (
                        <span className="text-[11px] text-slate-400">
                          ({fl.totalReviews})
                        </span>
                      )}
                    </div>
                  </td>

                  {/* 7. Earnings */}
                  <td className="py-3.5 px-4 text-right">
                    <div>
                      <p className="font-extrabold text-slate-900 text-xs sm:text-sm">
                        {fl.earnings.formattedTotal}
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        ${fl.hourlyRate}/hr
                      </p>
                    </div>
                  </td>

                  {/* 8. Status & KYC */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-col gap-1 items-start">
                      {/* Account Status Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          fl.accountStatus === "Active"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                            : fl.accountStatus === "Suspended"
                            ? "bg-amber-50 text-amber-700 border border-amber-200/60"
                            : "bg-rose-50 text-rose-700 border border-rose-200/60"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            fl.accountStatus === "Active"
                              ? "bg-emerald-500"
                              : fl.accountStatus === "Suspended"
                              ? "bg-amber-500"
                              : "bg-rose-500"
                          }`}
                        />
                        {fl.accountStatus}
                      </span>

                      {/* Verification Status Badge */}
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-semibold ${
                          fl.verificationStatus === "Verified"
                            ? "text-violet-700"
                            : fl.verificationStatus === "Pending"
                            ? "text-blue-600"
                            : "text-slate-400"
                        }`}
                      >
                        {fl.verificationStatus === "Verified" && <CheckCircle2 className="w-2.5 h-2.5" />}
                        {fl.verificationStatus === "Pending" && <Clock className="w-2.5 h-2.5" />}
                        {fl.verificationStatus}
                      </span>
                    </div>
                  </td>

                  {/* 9. Joined Date */}
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    <div>
                      <p className="text-slate-700 font-medium">{fl.joinedDate}</p>
                      <p className="text-[10px] text-slate-400">{fl.lastActive}</p>
                    </div>
                  </td>

                  {/* 10. Actions Dropdown */}
                  <td className="py-3.5 px-4 text-right relative">
                    <div className="inline-block text-left" ref={isDropdownOpen ? dropdownRef : null}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdownId(isDropdownOpen ? null : fl.id)
                        }
                        className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                        title="Actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {isDropdownOpen && (
                        <div className="absolute right-4 mt-1 w-52 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150">
                          {/* View Profile */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onSelectFreelancer(fl);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-400" />
                            <span>View Profile</span>
                          </button>

                          {/* View Dashboard (Admin Inspection) */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewDashboard(fl);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-violet-700 hover:bg-violet-50 font-bold transition cursor-pointer"
                          >
                            <Shield className="w-3.5 h-3.5 text-violet-600" />
                            <span>View Dashboard</span>
                          </button>

                          {/* View Gigs */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewGigs(fl);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <Package className="w-3.5 h-3.5 text-slate-400" />
                            <span>View Gigs ({fl.totalGigs})</span>
                          </button>

                          {/* View Orders */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewOrders(fl);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5 text-slate-400" />
                            <span>View Orders ({fl.completedOrders})</span>
                          </button>

                          {/* Edit Profile */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onEditProfile(fl);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                            <span>Edit Profile</span>
                          </button>

                          <div className="h-px bg-slate-100 my-1" />

                          {/* Suspend or Reactivate */}
                          {fl.accountStatus === "Active" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onTriggerSuspend(fl);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-amber-700 hover:bg-amber-50 font-semibold transition cursor-pointer"
                            >
                              <Lock className="w-3.5 h-3.5 text-amber-600" />
                              <span>Suspend Account</span>
                            </button>
                          ) : fl.accountStatus === "Suspended" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onTriggerReactivate(fl);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-emerald-700 hover:bg-emerald-50 font-semibold transition cursor-pointer"
                            >
                              <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Reactivate Account</span>
                            </button>
                          ) : null}

                          {/* Block or Unblock */}
                          {fl.accountStatus !== "Blocked" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onTriggerBlock(fl);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 font-semibold transition cursor-pointer"
                            >
                              <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                              <span>Block Account</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onTriggerUnblock(fl);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-emerald-700 hover:bg-emerald-50 font-semibold transition cursor-pointer"
                            >
                              <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Unblock Account</span>
                            </button>
                          )}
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
