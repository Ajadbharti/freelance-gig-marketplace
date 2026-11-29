"use client";

import Link from "next/link";
import { ArrowRight, Eye, ShieldCheck } from "lucide-react";

export default function FreelancerRecentOrders({ orders = [] }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs">
      {/* Table Header Strip */}
      <div className="p-5 sm:p-6 pb-4 flex items-center justify-between border-b border-slate-100">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Recent Client Orders
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Active milestone deliveries and completed contract disbursements.
          </p>
        </div>

        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 hover:text-violet-900 hover:underline"
        >
          <span>View All Orders</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-sans">
            <tr>
              <th className="py-3.5 pl-6 pr-3">Order ID</th>
              <th className="py-3.5 px-4">Service &amp; Gig</th>
              <th className="py-3.5 px-4">Client</th>
              <th className="py-3.5 px-3">Order Date</th>
              <th className="py-3.5 px-3">Delivery Date</th>
              <th className="py-3.5 px-4">Amount</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 pl-4 pr-6 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                  No active orders yet. Orders from clients will appear here.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/60 transition-colors">
                {/* Order ID */}
                <td className="py-4 pl-6 pr-3 font-mono font-bold whitespace-nowrap">
                  <Link
                    href={`/orders/${order.id}`}
                    className="text-violet-600 hover:text-violet-800 hover:underline"
                  >
                    #{order.id}
                  </Link>
                </td>

                {/* Gig Thumbnail & Title */}
                <td className="py-4 px-4">
                  <Link
                    href={`/orders/${order.id}`}
                    className="flex items-center gap-3 max-w-xs sm:max-w-sm group"
                  >
                    <img
                      src={order.gigCover}
                      alt={order.gigTitle}
                      className="h-10 w-10 rounded-xl object-cover shrink-0 border border-slate-200 group-hover:border-violet-400 transition"
                      loading="lazy"
                    />
                    <span className="font-semibold text-slate-900 truncate leading-snug group-hover:text-violet-600 transition">
                      {order.gigTitle}
                    </span>
                  </Link>
                </td>

                {/* Client Name & Avatar */}
                <td className="py-4 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <img
                      src={order.client.avatar}
                      alt={order.client.name}
                      className="h-7 w-7 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <span className="font-medium text-slate-800 text-xs block">
                        {order.client.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {order.client.company}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Order Date */}
                <td className="py-4 px-3 whitespace-nowrap text-xs text-slate-500 font-sans">
                  {order.orderDate}
                </td>

                {/* Delivery Date */}
                <td className="py-4 px-3 whitespace-nowrap text-xs font-medium text-slate-700 font-sans">
                  {order.deliveryDate}
                </td>

                {/* Amount */}
                <td className="py-4 px-4 whitespace-nowrap font-headline font-extrabold text-slate-900">
                  ${order.amount}
                </td>

                {/* Status Badge */}
                <td className="py-4 px-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${order.statusColor}`}
                  >
                    <span>{order.status}</span>
                  </span>
                </td>

                {/* View Details Action */}
                <td className="py-4 pl-4 pr-6 text-right whitespace-nowrap">
                  <Link
                    href={`/orders/${order.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:text-violet-600 hover:border-violet-200 hover:bg-violet-50 transition cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
                  </Link>
                </td>
              </tr>
            ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
