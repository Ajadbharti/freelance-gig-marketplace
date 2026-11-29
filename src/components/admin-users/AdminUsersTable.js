"use client";

import { useState } from "react";
import {
  Ban,
  Briefcase,
  CheckCircle2,
  Edit2,
  ExternalLink,
  Eye,
  History,
  LayoutDashboard,
  MoreVertical,
  PauseCircle,
  PlayCircle,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export default function AdminUsersTable({
  users = [],
  onSelectUser,
  onViewDashboard,
  onEditUser,
  onTriggerSuspend,
  onTriggerReactivate,
  onTriggerBlock,
  onTriggerUnblock,
  onViewOrderHistory,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);

  function getStatusBadge(status) {
    switch (status) {
      case "Active":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
      case "Suspended":
        return "bg-amber-50 text-amber-700 border-amber-200/80";
      case "Blocked":
        return "bg-rose-50 text-rose-700 border-rose-200/80";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-4 font-headline">User Profile</th>
              <th className="py-3.5 px-4 font-headline">Email</th>
              <th className="py-3.5 px-4 font-headline">User ID</th>
              <th className="py-3.5 px-4 font-headline">Role</th>
              <th className="py-3.5 px-4 font-headline">Registered</th>
              <th className="py-3.5 px-4 font-headline">Last Active</th>
              <th className="py-3.5 px-4 font-headline">Status</th>
              <th className="py-3.5 px-4 font-headline text-center">Orders</th>
              <th className="py-3.5 px-4 font-headline text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => {
              const isFreelancer = user.role === "Freelancer";
              const isMenuOpen = openMenuId === user.id;

              return (
                <tr
                  key={user.id}
                  className="hover:bg-slate-50/80 transition group"
                >
                  {/* User Profile Image & Name */}
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => onSelectUser(user)}
                      className="flex items-center gap-3 text-left cursor-pointer group-hover:opacity-95"
                    >
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-9 h-9 rounded-2xl object-cover ring-2 ring-slate-100 shrink-0 shadow-2xs"
                      />
                      <div className="min-w-0">
                        <span className="font-bold text-slate-900 block truncate hover:text-violet-600 transition">
                          {user.name}
                        </span>
                        <span className="text-[11px] text-slate-400 block truncate max-w-[160px]">
                          {user.title || user.location}
                        </span>
                      </div>
                    </button>
                  </td>

                  {/* Email Address */}
                  <td className="py-3.5 px-4 font-mono text-[11px] text-slate-600">
                    {user.email}
                  </td>

                  {/* User ID */}
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                    {user.id}
                  </td>

                  {/* Role Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isFreelancer
                          ? "bg-indigo-50 text-indigo-700 border border-indigo-200/70"
                          : "bg-blue-50 text-blue-700 border border-blue-200/70"
                      }`}
                    >
                      {isFreelancer ? (
                        <Briefcase className="w-3 h-3" />
                      ) : (
                        <UserCheck className="w-3 h-3" />
                      )}
                      <span>{user.role}</span>
                    </span>
                  </td>

                  {/* Registration Date */}
                  <td className="py-3.5 px-4 text-slate-500">
                    {user.registeredDate}
                  </td>

                  {/* Last Active */}
                  <td className="py-3.5 px-4 text-slate-400 font-medium">
                    {user.lastActive}
                  </td>

                  {/* Account Status Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(
                        user.status
                      )}`}
                    >
                      {user.status}
                    </span>
                  </td>

                  {/* Total Orders */}
                  <td className="py-3.5 px-4 text-center font-bold text-slate-800 font-headline">
                    {user.totalOrders}
                  </td>

                  {/* Actions Dropdown Menu */}
                  <td className="py-3.5 px-4 text-right relative">
                    <div className="relative inline-block text-left">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(isMenuOpen ? null : user.id);
                        }}
                        className="p-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 hover:text-slate-900 text-slate-500 transition cursor-pointer"
                        title="User actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {isMenuOpen && (
                        <>
                          <div
                            className="fixed inset-0 z-30"
                            onClick={() => setOpenMenuId(null)}
                          />
                          <div className="absolute right-0 mt-1 w-52 bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 z-40 text-xs divide-y divide-slate-100 animate-in fade-in zoom-in-95 duration-150">
                            {/* Group 1: Inspect & View */}
                            <div className="py-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onSelectUser(user);
                                }}
                                className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium"
                              >
                                <Eye className="w-3.5 h-3.5 text-slate-400" />
                                <span>View Full Profile</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onViewDashboard(user);
                                }}
                                className="w-full px-3 py-2 text-left text-violet-700 hover:bg-violet-50 flex items-center gap-2 font-semibold"
                              >
                                <LayoutDashboard className="w-3.5 h-3.5 text-violet-600" />
                                <span>
                                  Manage as {isFreelancer ? "Freelancer" : "Client"}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onViewOrderHistory(user);
                                }}
                                className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium"
                              >
                                <History className="w-3.5 h-3.5 text-slate-400" />
                                <span>View Order History</span>
                              </button>
                            </div>

                            {/* Group 2: Edit */}
                            <div className="py-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onEditUser(user);
                                }}
                                className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium"
                              >
                                <Edit2 className="w-3.5 h-3.5 text-slate-400" />
                                <span>Edit User Record</span>
                              </button>
                            </div>

                            {/* Group 3: Account Governance Actions */}
                            <div className="py-1">
                              {user.status === "Suspended" ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    onTriggerReactivate(user);
                                  }}
                                  className="w-full px-3 py-2 text-left text-emerald-700 hover:bg-emerald-50 flex items-center gap-2 font-semibold"
                                >
                                  <PlayCircle className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>Reactivate Account</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    onTriggerSuspend(user);
                                  }}
                                  className="w-full px-3 py-2 text-left text-amber-700 hover:bg-amber-50 flex items-center gap-2 font-semibold"
                                >
                                  <PauseCircle className="w-3.5 h-3.5 text-amber-600" />
                                  <span>Suspend Account</span>
                                </button>
                              )}

                              {user.status === "Blocked" ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    onTriggerUnblock(user);
                                  }}
                                  className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold"
                                >
                                  <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Lift Account Block</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    onTriggerBlock(user);
                                  }}
                                  className="w-full px-3 py-2 text-left text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-semibold"
                                >
                                  <Ban className="w-3.5 h-3.5 text-rose-500" />
                                  <span>Block Account</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </>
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
