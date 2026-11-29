"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, Eye, ShoppingBag } from "lucide-react";

export default function AdminRecentOrdersTable({ orders = [], onViewOrder }) {
  function getStatusBadge(status) {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
      case "In Progress":
        return "bg-blue-50 text-blue-700 border-blue-200/80";
      case "Delivered":
        return "bg-purple-50 text-purple-700 border-purple-200/80";
      default:
        return "bg-amber-50 text-amber-700 border-amber-200/80";
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-violet-600" />
            <span>Recent Platform Orders</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitor real-time escrow deposits, project deliverables, and contract statuses.
          </p>
        </div>

        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:text-violet-900 bg-violet-50 hover:bg-violet-100/80 px-3 py-1.5 rounded-xl transition self-start sm:self-center border border-violet-200/70"
        >
          <span>View All Orders</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Responsive Table Container */}
      <div className="overflow-x-auto -mx-6 sm:mx-0">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-4 rounded-l-xl">Order ID</th>
              <th className="py-3 px-4">Client</th>
              <th className="py-3 px-4">Freelancer</th>
              <th className="py-3 px-4">Service</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right rounded-r-xl">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((ord) => (
              <tr key={ord.id} className="hover:bg-slate-50/70 transition">
                {/* Order ID */}
                <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                  #{ord.id}
                </td>

                {/* Client */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <img
                      src={ord.client.avatar}
                      alt={ord.client.name}
                      className="w-6 h-6 rounded-full object-cover shrink-0"
                    />
                    <span className="font-semibold text-slate-800 truncate max-w-[120px]">
                      {ord.client.name}
                    </span>
                  </div>
                </td>

                {/* Freelancer */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <img
                      src={ord.freelancer.avatar}
                      alt={ord.freelancer.name}
                      className="w-6 h-6 rounded-full object-cover shrink-0"
                    />
                    <span className="font-semibold text-slate-800 truncate max-w-[120px]">
                      {ord.freelancer.name}
                    </span>
                  </div>
                </td>

                {/* Gig Title */}
                <td className="py-3.5 px-4 max-w-[200px]">
                  <span className="line-clamp-1 font-medium text-slate-700" title={ord.gigTitle}>
                    {ord.gigTitle}
                  </span>
                </td>

                {/* Amount */}
                <td className="py-3.5 px-4 font-bold text-slate-900 font-headline">
                  ${ord.amount}
                </td>

                {/* Date */}
                <td className="py-3.5 px-4 text-slate-400">
                  {ord.date}
                </td>

                {/* Status Badge */}
                <td className="py-3.5 px-4">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(
                      ord.status
                    )}`}
                  >
                    {ord.status}
                  </span>
                </td>

                {/* Action */}
                <td className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => onViewOrder(ord)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 hover:border-violet-300 hover:text-violet-700 bg-white text-slate-600 font-semibold transition cursor-pointer shadow-2xs"
                  >
                    <Eye className="w-3 h-3" />
                    <span>View</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
