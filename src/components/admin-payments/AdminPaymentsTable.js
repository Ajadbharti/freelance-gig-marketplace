"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Eye,
  FileText,
  MoreVertical,
  RotateCcw,
  ShieldCheck,
  User,
  XCircle,
} from "lucide-react";

export default function AdminPaymentsTable({
  payments,
  onSelectPayment,
  onViewRelatedOrder,
  onViewClientProfile,
  onViewFreelancerProfile,
  onExportReceipt,
  onOpenRefundModal,
}) {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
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

  const handleCopyId = (e, txnId) => {
    e.stopPropagation();
    navigator.clipboard.writeText(txnId);
    setCopiedId(txnId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  function getStatusBadge(status) {
    switch (status) {
      case "Successful":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Successful
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Pending Settlement
          </span>
        );
      case "Failed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200/60">
            <XCircle className="w-3 h-3 text-rose-600" />
            Failed
          </span>
        );
      case "Refunded":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200/60">
            <RotateCcw className="w-3 h-3 text-purple-600" />
            Refunded
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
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
              <th className="py-3.5 px-4 sm:px-5">Transaction ID</th>
              <th className="py-3.5 px-3">Order ID</th>
              <th className="py-3.5 px-4">Client</th>
              <th className="py-3.5 px-4">Freelancer</th>
              <th className="py-3.5 px-4">Order Amount</th>
              <th className="py-3.5 px-3">Platform Fee</th>
              <th className="py-3.5 px-3">Freelancer Net</th>
              <th className="py-3.5 px-4">Payment Method</th>
              <th className="py-3.5 px-3">Payment Date</th>
              <th className="py-3.5 px-4">Payment Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {payments.map((txn) => {
              const isDropdownOpen = openDropdownId === txn.id;
              const canRefund = txn.status === "Successful";

              return (
                <tr
                  key={txn.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* 1. Transaction ID */}
                  <td className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectPayment(txn)}
                        className="font-mono text-xs font-bold text-violet-700 hover:text-violet-900 bg-violet-50 hover:bg-violet-100 px-2.5 py-1 rounded-lg border border-violet-200/60 transition cursor-pointer"
                        title="View transaction details"
                      >
                        {txn.id}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleCopyId(e, txn.id)}
                        className="text-slate-400 hover:text-slate-600 transition p-1 rounded-md hover:bg-slate-100"
                        title="Copy Transaction ID"
                      >
                        {copiedId === txn.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </td>

                  {/* 2. Order ID */}
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onViewRelatedOrder(txn.orderId)}
                      className="font-mono text-xs text-slate-600 hover:text-violet-600 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>#{txn.orderId}</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-400" />
                    </button>
                  </td>

                  {/* 3. Client */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={txn.client.avatar}
                        alt={txn.client.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewClientProfile(txn.client)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition text-xs truncate block text-left cursor-pointer"
                        >
                          {txn.client.name}
                        </button>
                        <span className="text-[10px] text-slate-400 truncate block">
                          {txn.client.company || txn.client.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 4. Freelancer */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={txn.freelancer.avatar}
                        alt={txn.freelancer.name}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewFreelancerProfile(txn.freelancer)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition text-xs truncate block text-left cursor-pointer"
                        >
                          {txn.freelancer.name}
                        </button>
                        <span className="text-[10px] text-slate-400 truncate block">
                          {txn.freelancer.payoutMethod || txn.freelancer.country}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 5. Order Amount (Gross) */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="font-black text-slate-900 text-xs sm:text-sm font-headline">
                      ${txn.orderAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </div>
                    <span className="text-[9px] text-slate-400 block">Gross charge</span>
                  </td>

                  {/* 6. Platform Fee */}
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <span className="font-bold text-emerald-700 text-xs">
                      +${txn.platformFee.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-[9px] text-emerald-600/80 block">10% Take</span>
                  </td>

                  {/* 7. Freelancer Earnings */}
                  <td className="py-3.5 px-3 whitespace-nowrap">
                    <span className="font-bold text-slate-800 text-xs">
                      ${txn.freelancerEarnings.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-[9px] text-slate-400 block">90% Payout</span>
                  </td>

                  {/* 8. Payment Method */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                      <CreditCard className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate max-w-[130px]">{txn.paymentMethod}</span>
                    </div>
                  </td>

                  {/* 9. Payment Date */}
                  <td className="py-3.5 px-3 whitespace-nowrap text-xs text-slate-600">
                    {txn.paymentDate}
                  </td>

                  {/* 10. Payment Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getStatusBadge(txn.status)}
                  </td>

                  {/* 11. Actions */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1 relative">
                      {/* Direct Details Button */}
                      <button
                        type="button"
                        onClick={() => onSelectPayment(txn)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-violet-700 hover:bg-violet-50 transition cursor-pointer"
                        title="View Payment Ledger"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* 3-Dots Dropdown Toggle */}
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdownId(isDropdownOpen ? null : txn.id)
                        }
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                        title="More actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {isDropdownOpen && (
                        <div
                          ref={dropdownRef}
                          className="absolute right-0 top-full mt-1 w-56 rounded-2xl bg-white shadow-xl border border-slate-200/90 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150 text-left"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onSelectPayment(txn);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-violet-600" />
                            <span>View Payment Details</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewRelatedOrder(txn.orderId);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                            <span>View Related Order</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewClientProfile(txn.client);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <User className="w-3.5 h-3.5 text-slate-500" />
                            <span>View Client Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onViewFreelancerProfile(txn.freelancer);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <User className="w-3.5 h-3.5 text-amber-500" />
                            <span>View Freelancer Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onExportReceipt(txn);
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5 text-blue-500" />
                            <span>Export Simulated Receipt</span>
                          </button>

                          {txn.refund && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenDropdownId(null);
                                onSelectPayment(txn);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-50 transition cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5 text-purple-600" />
                              <span>View Refund Details</span>
                            </button>
                          )}

                          {canRefund && !txn.refund && (
                            <>
                              <div className="my-1 border-t border-slate-100" />
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenDropdownId(null);
                                  onOpenRefundModal(txn);
                                }}
                                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5 text-rose-500" />
                                <span>Process Escrow Refund</span>
                              </button>
                            </>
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
