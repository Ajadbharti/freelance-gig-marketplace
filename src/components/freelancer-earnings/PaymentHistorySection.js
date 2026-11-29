"use client";

import { CheckCircle2, Download, ExternalLink, Receipt, Eye } from "lucide-react";
import { PAYMENT_HISTORY_DATA } from "./earningsData";

export default function PaymentHistorySection({
  onViewPaymentDetails,
}) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Payment &amp; Payout Disbursement History
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Historical bank transfers and batch disbursements processed from escrow to your linked account.
          </p>
        </div>

        <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-xl">
          {PAYMENT_HISTORY_DATA.length} Completed Payouts
        </span>
      </div>

      {/* Payment Records Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 font-sans">
            <tr>
              <th className="py-3 pl-4 pr-3">Payment Reference</th>
              <th className="py-3 px-4">Related Order / Scope</th>
              <th className="py-3 px-3">Date</th>
              <th className="py-3 px-3">Method</th>
              <th className="py-3 px-4">Disbursed Amount</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 pl-3 pr-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {PAYMENT_HISTORY_DATA.map((payment) => (
              <tr key={payment.ref} className="hover:bg-slate-50/60 transition">
                <td className="py-3.5 pl-4 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                  {payment.ref}
                </td>

                <td className="py-3.5 px-4 font-sans font-medium text-slate-700 whitespace-nowrap">
                  {payment.orderId}
                </td>

                <td className="py-3.5 px-3 text-xs text-slate-500 font-mono whitespace-nowrap">
                  {payment.date}
                </td>

                <td className="py-3.5 px-3 text-xs text-slate-600 font-sans whitespace-nowrap">
                  {payment.method}
                </td>

                <td className="py-3.5 px-4 font-headline font-extrabold text-emerald-700 whitespace-nowrap">
                  ${payment.amount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>

                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{payment.status}</span>
                  </span>
                </td>

                <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onViewPaymentDetails(payment)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-violet-600 transition cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Details</span>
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
