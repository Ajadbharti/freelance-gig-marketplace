"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Eye, UserCheck, Users } from "lucide-react";

export default function AdminRecentUsersTable({ users = [], onViewUser }) {
  function getStatusBadge(status) {
    switch (status) {
      case "Active":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
      case "Pending Verification":
        return "bg-amber-50 text-amber-700 border-amber-200/80";
      case "Suspended":
        return "bg-rose-50 text-rose-700 border-rose-200/80";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <Users className="w-5 h-5 text-violet-600" />
            <span>Recent User Registrations</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit newly joined freelancers and clients across the marketplace.
          </p>
        </div>

        <Link
          href="/admin/users"
          className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:text-violet-900 bg-violet-50 hover:bg-violet-100/80 px-3 py-1.5 rounded-xl transition self-start sm:self-center border border-violet-200/70"
        >
          <span>View All Users</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Responsive Table Container */}
      <div className="overflow-x-auto -mx-6 sm:mx-0">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-4 rounded-l-xl">User</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Registered</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right rounded-r-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((u) => {
              const isFreelancer = u.role === "Freelancer";
              return (
                <tr key={u.id} className="hover:bg-slate-50/70 transition">
                  {/* User Avatar & Name */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-100 shrink-0"
                      />
                      <span className="font-bold text-slate-900">
                        {u.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                    {u.email}
                  </td>

                  {/* Role */}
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
                      <span>{u.role}</span>
                    </span>
                  </td>

                  {/* Registered Date */}
                  <td className="py-3.5 px-4 text-slate-400">
                    {u.registeredDate}
                  </td>

                  {/* Account Status Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(
                        u.status
                      )}`}
                    >
                      {u.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onViewUser(u)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 hover:border-violet-300 hover:text-violet-700 bg-white text-slate-600 font-semibold transition cursor-pointer shadow-2xs"
                    >
                      <Eye className="w-3 h-3" />
                      <span>View Profile</span>
                    </button>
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
