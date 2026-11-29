"use client";

import Link from "next/link";
import { Eye, FileText, ArrowUpRight } from "lucide-react";
import { TRANSACTION_STATUS_CONFIG } from "./earningsData";

export default function TransactionsTable({
  transactions = [],
  onViewDetails,
}) {
  function renderStatusBadge(status) {
    const config =
      TRANSACTION_STATUS_CONFIG[status] || TRANSACTION_STATUS_CONFIG.Completed;

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${config.bg} ${config.text} ${config.border}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
        <span>{config.label}</span>
      </span>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-sans">
            <tr>
              <th className="py-3.5 pl-6 pr-3">Transaction ID</th>
              <th className="py-3.5 px-4">Order ID</th>
              <th className="py-3.5 px-4">Gig / Service</th>
              <th className="py-3.5 px-3">Date</th>
              <th className="py-3.5 px-3">Gross</th>
              <th className="py-3.5 px-3">Fee (10%)</th>
              <th className="py-3.5 px-4">Net Earnings</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 pl-3 pr-6 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {transactions.map((txn) => (
              <tr
                key={txn.id}
                className="hover:bg-slate-50/60 transition-colors group"
              >
                {/* 1. Transaction ID */}
                <td className="py-4 pl-6 pr-3 font-mono font-bold whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onViewDetails(txn)}
                    className="text-violet-600 hover:text-violet-800 hover:underline cursor-pointer"
                  >
                    {txn.id}
                  </button>
                </td>

                {/* 2. Order ID */}
                <td className="py-4 px-4 whitespace-nowrap font-mono">
                  <Link
                    href={`/dashboard/freelancer/orders/${txn.orderId}`}
                    className="text-slate-700 hover:text-violet-600 font-semibold hover:underline"
                  >
                    #{txn.orderId}
                  </Link>
                </td>

                {/* 3. Gig Title */}
                <td className="py-4 px-4">
                  <div className="max-w-xs sm:max-w-sm">
                    <span className="font-semibold text-slate-900 truncate block leading-snug">
                      {txn.gigTitle}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono block">
                      Client: {txn.client}
                    </span>
                  </div>
                </td>

                {/* 4. Date */}
                <td className="py-4 px-3 whitespace-nowrap text-xs text-slate-500 font-mono">
                  {txn.date}
                </td>

                {/* 5. Gross Amount */}
                <td className="py-4 px-3 whitespace-nowrap font-headline font-semibold text-slate-800">
                  ${txn.grossAmount}.00
                </td>

                {/* 6. Platform Fee */}
                <td className="py-4 px-3 whitespace-nowrap font-mono text-xs text-slate-500">
                  {txn.platformFee > 0 ? `-$${txn.platformFee}.00` : "$0.00"}
                </td>

                {/* 7. Net Amount */}
                <td className="py-4 px-4 whitespace-nowrap font-headline font-extrabold text-slate-900">
                  ${txn.netAmount}.00
                </td>

                {/* 8. Status */}
                <td className="py-4 px-4 whitespace-nowrap">
                  {renderStatusBadge(txn.status)}
                </td>

                {/* 9. Action */}
                <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onViewDetails(txn)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-violet-600 transition cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Receipt</span>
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
