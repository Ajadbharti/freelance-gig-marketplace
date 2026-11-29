"use client";

import { useState, useRef, useEffect } from "react";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  DollarSign,
  Edit3,
  Eye,
  History,
  Lock,
  MoreVertical,
  Shield,
  ShieldAlert,
  ShoppingBag,
  Unlock,
  UserCheck,
} from "lucide-react";

export default function AdminClientsTable({
  clients,
  onSelectClient,
  onViewDashboard,
  onViewOrderHistory,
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
              <th className="py-3.5 px-4 sm:px-6">Client</th>
              <th className="py-3.5 px-4">Email & Location</th>
              <th className="py-3.5 px-3 text-center">Total Orders</th>
              <th className="py-3.5 px-3 text-center">Active Orders</th>
              <th className="py-3.5 px-3 text-center">Completed</th>
              <th className="py-3.5 px-4 text-right">Total Spending</th>
              <th className="py-3.5 px-4">Account Status</th>
              <th className="py-3.5 px-4">Joined Date</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {clients.map((client) => {
              const isDropdownOpen = openDropdownId === client.id;

              return (
                <tr
                  key={client.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* 1. Client Info */}
                  <td className="py-3.5 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative shrink-0">
                        <img
                          src={client.avatar}
                          alt={client.name}
                          className="w-10 h-10 rounded-2xl object-cover ring-2 ring-slate-100 group-hover:ring-violet-200 transition"
                        />
                        <span
                          className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-white ${
                            client.accountStatus === "Active"
                              ? "bg-emerald-500"
                              : client.accountStatus === "Suspended"
                              ? "bg-amber-500"
                              : "bg-rose-500"
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onSelectClient(client)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition truncate text-xs sm:text-sm text-left cursor-pointer block"
                        >
                          {client.name}
                        </button>
                        <p className="text-[11px] text-slate-500 truncate max-w-[170px] flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
                          <span>{client.company}</span>
                        </p>
                        <span className="font-mono text-[10px] text-slate-400">
                          {client.id}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 2. Email & Location */}
                  <td className="py-3.5 px-4">
                    <div className="space-y-0.5">
                      <p className="text-xs text-slate-800 font-medium truncate max-w-[170px]">
                        {client.email}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {client.location}
                      </p>
                    </div>
                  </td>

                  {/* 3. Total Orders */}
                  <td className="py-3.5 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => onViewOrderHistory(client)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-violet-100 text-slate-700 hover:text-violet-800 text-xs font-bold transition cursor-pointer"
                      title="View all client orders"
                    >
                      <ShoppingBag className="w-3 h-3 text-slate-500" />
                      <span>{client.totalOrders}</span>
                    </button>
                  </td>

                  {/* 4. Active Orders */}
                  <td className="py-3.5 px-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                        client.activeOrders > 0
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "text-slate-400"
                      }`}
                    >
                      {client.activeOrders}
                    </span>
                  </td>

                  {/* 5. Completed Orders */}
                  <td className="py-3.5 px-3 text-center">
                    <span className="font-bold text-slate-700 text-xs">
                      {client.completedOrders}
                    </span>
                  </td>

                  {/* 6. Total Spending */}
                  <td className="py-3.5 px-4 text-right">
                    <div>
                      <p className="font-extrabold text-slate-900 text-xs sm:text-sm">
                        {client.spending.formattedTotal}
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Avg: {client.spending.formattedAvg}
                      </p>
                    </div>
                  </td>

                  {/* 7. Account Status */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        client.accountStatus === "Active"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                          : client.accountStatus === "Suspended"
                          ? "bg-amber-50 text-amber-700 border border-amber-200/60"
                          : "bg-rose-50 text-rose-700 border border-rose-200/60"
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
                  </td>

                  {/* 8. Joined Date */}
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    <div>
                      <p className="text-slate-700 font-medium">{client.joinedDate}</p>
                      <p className="text-[10px] text-slate-400">{client.lastActive}</p>
                    </div>
                  </td>

                  {/* 9. Actions Dropdown */}
                  <td className="py-3.5 px-4 text-right relative">
                    <div className="inline-block text-left" ref={isDropdownOpen ? dropdownRef : null}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdownId(isDropdownOpen ? null : client.id)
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
                              onSelectClient(client);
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
                              onViewDashboard(client);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-violet-700 hover:bg-violet-50 font-bold transition cursor-pointer"
                          >
                            <Shield className="w-3.5 h-3.5 text-violet-600" />
                            <span>View Dashboard</span>
                          </button>

                          {/* View Order History */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewOrderHistory(client);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <History className="w-3.5 h-3.5 text-slate-400" />
                            <span>Order History ({client.totalOrders})</span>
                          </button>

                          {/* Edit Profile */}
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onEditProfile(client);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold transition cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                            <span>Edit Profile</span>
                          </button>

                          <div className="h-px bg-slate-100 my-1" />

                          {/* Suspend or Reactivate */}
                          {client.accountStatus === "Active" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onTriggerSuspend(client);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-amber-700 hover:bg-amber-50 font-semibold transition cursor-pointer"
                            >
                              <Lock className="w-3.5 h-3.5 text-amber-600" />
                              <span>Suspend Account</span>
                            </button>
                          ) : client.accountStatus === "Suspended" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onTriggerReactivate(client);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-emerald-700 hover:bg-emerald-50 font-semibold transition cursor-pointer"
                            >
                              <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Reactivate Account</span>
                            </button>
                          ) : null}

                          {/* Block or Unblock */}
                          {client.accountStatus !== "Blocked" ? (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onTriggerBlock(client);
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
                                onTriggerUnblock(client);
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
