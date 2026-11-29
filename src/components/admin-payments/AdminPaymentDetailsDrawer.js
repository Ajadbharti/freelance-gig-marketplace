"use client";

import { useEffect, useState } from "react";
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
  Info,
  Package,
  Receipt,
  RotateCcw,
  ShieldCheck,
  User,
  X,
  XCircle,
} from "lucide-react";

export default function AdminPaymentDetailsDrawer({
  payment,
  isOpen,
  onClose,
  onViewRelatedOrder,
  onViewClientProfile,
  onViewFreelancerProfile,
  onExportReceipt,
  onOpenRefundModal,
}) {
  const [copied, setCopied] = useState(false);

  // Close on ESC
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !payment) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(payment.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const canRefund = payment.status === "Successful" && !payment.refund;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <aside className="w-screen max-w-xl sm:max-w-2xl bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-slate-200/90 flex items-center justify-between bg-slate-50/70 shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-0.5 rounded-lg flex items-center gap-1.5">
                  {payment.id}
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="text-violet-500 hover:text-violet-800 transition"
                    title="Copy Transaction ID"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </span>

                {/* Simulated Indicator */}
                <span className="bg-amber-100 text-amber-800 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-amber-200">
                  Demo Simulated
                </span>

                {/* Status Badge */}
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    payment.status === "Successful"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : payment.status === "Pending"
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : payment.status === "Failed"
                      ? "bg-rose-50 text-rose-700 border border-rose-200"
                      : "bg-purple-50 text-purple-700 border border-purple-200"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      payment.status === "Successful"
                        ? "bg-emerald-500"
                        : payment.status === "Failed"
                        ? "bg-rose-500"
                        : payment.status === "Pending"
                        ? "bg-amber-500 animate-pulse"
                        : "bg-purple-500"
                    }`}
                  />
                  {payment.status}
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-black text-slate-900 font-headline">
                Payment Record & Escrow Audit
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition cursor-pointer"
              title="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body Scrollable */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Top Vault & Financial Summary Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 text-white shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-violet-200 uppercase font-bold tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Gross Client Payment
                  </span>
                  <div className="text-2xl sm:text-3xl font-black font-headline mt-0.5">
                    ${payment.orderAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">
                    Escrow State
                  </span>
                  <span className="text-xs font-bold text-emerald-300">
                    {payment.escrowStatus}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">
                    Platform Revenue (10%)
                  </span>
                  <span className="text-emerald-400 font-bold text-sm">
                    +${payment.platformFee.toFixed(2)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">
                    Freelancer Payout (90%)
                  </span>
                  <span className="text-white font-bold text-sm">
                    ${payment.freelancerEarnings.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Refund Information Banner (if refunded) */}
            {payment.refund && (
              <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-purple-900 flex items-center gap-1.5">
                    <RotateCcw className="w-4 h-4 text-purple-600" />
                    Refund Disbursed
                  </span>
                  <span className="font-bold text-purple-900 font-headline">
                    -${payment.refund.amount.toFixed(2)}
                  </span>
                </div>
                <p className="text-slate-700 leading-relaxed">
                  Reason: <strong>{payment.refund.reason}</strong>
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-purple-100 text-[10px] text-purple-700">
                  <span>Authorized by: {payment.refund.authorizedBy || "Super Admin"}</span>
                  <span className="font-mono">Ref: {payment.refund.refundRef}</span>
                </div>
              </div>
            )}

            {/* Failure Reason Banner (if failed) */}
            {payment.failureReason && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-1 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-rose-800">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  <span>Transaction Decline Reason</span>
                </div>
                <p className="text-rose-700 leading-relaxed">
                  {payment.failureReason}
                </p>
              </div>
            )}

            {/* Related Order Card */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={payment.gig.thumbnail}
                  alt={payment.gig.title}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-2xs shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-violet-700 uppercase">
                      Order #{payment.orderId}
                    </span>
                    <span>•</span>
                    <span className="text-[10px] text-slate-400">
                      {payment.package.name} Tier
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                    {payment.gig.title}
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewRelatedOrder(payment.orderId);
                }}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1 shrink-0 cursor-pointer shadow-2xs"
              >
                <span>View Order</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>

            {/* Client and Freelancer Two-Column Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Client Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Billed Client
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewClientProfile(payment.client);
                    }}
                    className="text-violet-600 hover:text-violet-800 text-[11px] font-bold cursor-pointer"
                  >
                    Profile →
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <img
                    src={payment.client.avatar}
                    alt={payment.client.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 text-xs truncate">
                      {payment.client.name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {payment.client.email}
                    </div>
                  </div>
                </div>
                <div className="pt-1 text-[11px] text-slate-500">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Billing Address</span>
                  <span className="line-clamp-1">{payment.client.billingAddress || payment.client.country}</span>
                </div>
              </div>

              {/* Freelancer Card */}
              <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Disbursed Specialist
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewFreelancerProfile(payment.freelancer);
                    }}
                    className="text-violet-600 hover:text-violet-800 text-[11px] font-bold cursor-pointer"
                  >
                    Profile →
                  </button>
                </div>
                <div className="flex items-center gap-2.5">
                  <img
                    src={payment.freelancer.avatar}
                    alt={payment.freelancer.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 text-xs truncate">
                      {payment.freelancer.name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {payment.freelancer.email}
                    </div>
                  </div>
                </div>
                <div className="pt-1 text-[11px] text-slate-500">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Payout Destination</span>
                  <span className="line-clamp-1 font-mono text-[10px]">{payment.freelancer.payoutMethod || "Stripe Connect"}</span>
                </div>
              </div>
            </div>

            {/* Gateway Technical Details */}
            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Gateway Technical Specs
              </span>
              <div className="grid grid-cols-2 gap-2 text-slate-600">
                <div>
                  <span className="text-slate-400 block text-[10px]">Method</span>
                  <strong className="text-slate-800">{payment.paymentMethod}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Gateway Reference</span>
                  <span className="font-mono text-slate-700 text-[10px] truncate block">
                    {payment.gatewayRef}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Timestamp</span>
                  <span className="text-slate-800">{payment.paymentDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">Environment</span>
                  <span className="font-bold text-amber-700">Simulated Sandbox</span>
                </div>
              </div>
            </div>

            {/* Transaction Activity Timeline */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-violet-600" />
                <span>Transaction Activity Timeline</span>
              </h4>

              <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 pl-1">
                {payment.timeline?.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 relative pl-2">
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 border-2 ${
                        step.completed
                          ? "bg-violet-600 border-violet-600 text-white"
                          : "bg-white border-slate-300"
                      }`}
                    >
                      {step.completed && <Check className="w-2.5 h-2.5" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <h5 className="font-bold text-xs text-slate-900">
                          {step.title}
                        </h5>
                        <span className="text-[10px] text-slate-400">
                          {step.date}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        {step.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-4 sm:p-5 border-t border-slate-200/90 bg-slate-50/80 shrink-0 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExportReceipt(payment);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-white text-slate-700 text-xs font-bold shadow-2xs transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-blue-600" />
                <span>Export Receipt</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewRelatedOrder(payment.orderId);
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-white text-slate-700 text-xs font-bold shadow-2xs transition cursor-pointer"
              >
                <ArrowUpRight className="w-3.5 h-3.5 text-violet-600" />
                <span>View Order #{payment.orderId}</span>
              </button>
            </div>

            {canRefund && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRefundModal(payment);
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-600" />
                <span>Process Escrow Refund (${payment.orderAmount.toFixed(2)})</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
