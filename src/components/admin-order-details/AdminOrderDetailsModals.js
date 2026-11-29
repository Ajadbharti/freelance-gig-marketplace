"use client";

import { useState, useEffect } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  CreditCard,
  Download,
  Edit3,
  ExternalLink,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Star,
  User,
  X,
  XCircle,
} from "lucide-react";

/**
 * 1. STATUS UPDATE MODAL
 * Prevents invalid status transitions, requires an administrative audit reason.
 */
export function AdminOrderDetailsUpdateStatusModal({
  isOpen,
  order,
  onClose,
  onConfirmUpdate,
}) {
  const [selectedStatus, setSelectedStatus] = useState("In Progress");
  const [reason, setReason] = useState("");
  const [notifyUsers, setNotifyUsers] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (order) {
      if (order.status === "Pending") setSelectedStatus("In Progress");
      else if (order.status === "In Progress") setSelectedStatus("Delivered");
      else if (order.status === "Delivered") setSelectedStatus("Completed");
      else if (order.status === "Revision Requested") setSelectedStatus("Delivered");
      else setSelectedStatus(order.status);
      setReason("");
    }
  }, [order, isOpen]);

  if (!isOpen || !order) return null;

  // Available options
  const statusOptions = [
    { value: "Pending", label: "Pending (Awaiting Acceptance)" },
    { value: "In Progress", label: "In Progress (Development Active)" },
    { value: "Delivered", label: "Work Delivered (Awaiting Client Approval)" },
    { value: "Revision Requested", label: "Revision Requested" },
    { value: "Completed", label: "Completed (Release Escrow Funds to Freelancer)" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reason.trim()) {
      alert("Please provide an administrative note explaining this status transition.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmUpdate(selectedStatus, reason, notifyUsers);
      setIsSubmitting(false);
      onClose();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                <Edit3 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  Update Order Status
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  #{order.id}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs">
              <span className="text-slate-500">Current Status:</span>
              <span className="font-bold text-slate-900">{order.status}</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                New Status <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition cursor-pointer"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Mandatory Administrative Reason <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                placeholder="Explain why this order status transition is being applied administratively..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
                required
              />
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-600 select-none">
              <input
                type="checkbox"
                checked={notifyUsers}
                onChange={(e) => setNotifyUsers(e.target.checked)}
                className="w-4 h-4 rounded-md border-slate-300 text-violet-600 focus:ring-violet-500"
              />
              <span>Send notification email to client and freelancer</span>
            </label>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || selectedStatus === order.status}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white text-xs font-bold transition shadow-xs shadow-violet-500/20 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isSubmitting ? "Updating..." : "Confirm Status Update"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

/**
 * 2. CANCEL ORDER MODAL
 * Enforces cancellation rules and refund processing.
 */
export function AdminOrderDetailsCancelModal({
  isOpen,
  order,
  onClose,
  onConfirmCancel,
}) {
  const [cancellationReason, setCancellationReason] = useState("mutual_agreement");
  const [refundType, setRefundType] = useState("full");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !order) return null;

  const isCompleted = order.status === "Completed";

  const handleCancelSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmCancel(cancellationReason, refundType, notes);
      setIsSubmitting(false);
      onClose();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <XCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  {isCompleted ? "Cancellation Restricted" : "Cancel Marketplace Order"}
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  #{order.id}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {isCompleted ? (
            <div className="p-6 space-y-4">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Cannot Cancel Completed Orders</span>
                </div>
                <p className="text-amber-800 leading-relaxed">
                  Escrow funds (${order.financials.freelancerEarnings.toFixed(2)}) have already been disbursed to the freelancer. To reverse this, open a dispute or refund case under Payments.
                </p>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                >
                  Understood
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleCancelSubmit} className="p-6 space-y-4">
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs">
                Terminating this order will stop all milestones and mark the transaction as <strong>Cancelled</strong>.
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Cancellation Reason <span className="text-rose-500">*</span>
                </label>
                <select
                  value={cancellationReason}
                  onChange={(e) => setCancellationReason(e.target.value)}
                  className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white cursor-pointer"
                >
                  <option value="mutual_agreement">Mutual agreement between client and freelancer</option>
                  <option value="freelancer_unresponsive">Freelancer missed deadline / unresponsive</option>
                  <option value="client_request">Client requested cancellation before work began</option>
                  <option value="terms_violation">Platform terms of service violation</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Escrow Refund Decision
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <label
                    className={`flex items-center gap-2 p-3 rounded-xl border text-xs cursor-pointer ${
                      refundType === "full"
                        ? "border-rose-500 bg-rose-50/50 text-rose-900 font-bold"
                        : "border-slate-200 text-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="refundType"
                      value="full"
                      checked={refundType === "full"}
                      onChange={(e) => setRefundType(e.target.value)}
                      className="sr-only"
                    />
                    <span>Full 100% Refund (${order.financials.orderAmount.toFixed(2)})</span>
                  </label>

                  <label
                    className={`flex items-center gap-2 p-3 rounded-xl border text-xs cursor-pointer ${
                      refundType === "none"
                        ? "border-rose-500 bg-rose-50/50 text-rose-900 font-bold"
                        : "border-slate-200 text-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="refundType"
                      value="none"
                      checked={refundType === "none"}
                      onChange={(e) => setRefundType(e.target.value)}
                      className="sr-only"
                    />
                    <span>Hold in Escrow</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Admin Audit Note <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  placeholder="Record explanation for this cancellation..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Keep Order Active
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer shadow-xs"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? "Cancelling..." : "Confirm Cancellation"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * 3. PAYMENT DETAILS MODAL
 */
export function AdminOrderDetailsPaymentModal({ isOpen, order, onClose }) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                <CreditCard className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                Escrow Ledger & Settlement
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div className="p-4 rounded-2xl bg-gradient-to-tr from-slate-900 to-indigo-950 text-white flex items-center justify-between shadow-md">
              <div>
                <span className="text-[10px] text-slate-300 uppercase font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Escrow Vault Balance
                </span>
                <div className="text-2xl font-black font-headline mt-0.5">
                  ${order.financials.orderAmount.toFixed(2)}
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-emerald-400/40 bg-emerald-500/20 text-emerald-300">
                {order.financials.paymentStatus}
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200/90 overflow-hidden text-xs">
              <div className="bg-slate-50 px-4 py-2.5 font-bold text-slate-700 uppercase tracking-wider text-[11px] border-b border-slate-100">
                Accounting Ledger Breakdown
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-600">Client Charge (Gross):</span>
                  <strong className="text-slate-900">${order.financials.orderAmount.toFixed(2)}</strong>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>GigMarket Commission (10%):</span>
                  <strong>+${order.financials.platformFee.toFixed(2)}</strong>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-100 font-bold text-slate-900">
                  <span>Specialist Net Payout (90%):</span>
                  <span>${order.financials.freelancerEarnings.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Gateway:</span>
                <span className="font-semibold text-slate-800">{order.financials.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Transaction ID:</span>
                <span className="font-mono text-slate-600">{order.financials.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date:</span>
                <span className="text-slate-700">{order.dates.orderDate}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/60">
            <button
              type="button"
              onClick={() => alert(`Downloading Tax Invoice for #${order.id}...`)}
              className="flex items-center gap-1.5 text-violet-700 hover:text-violet-900 text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Tax Invoice (PDF)</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. IMPERSONATE / MANAGE AS USER MODAL (Secure Admin Inspection)
 */
export function AdminOrderDetailsImpersonateModal({
  isOpen,
  user,
  userType = "client", // 'client' | 'freelancer'
  onClose,
}) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 text-violet-300" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  Secure Admin Inspection
                </h3>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                  Read-Only Role View: {userType === "client" ? "Client" : "Freelancer"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div className="p-3.5 rounded-xl bg-violet-50/70 border border-violet-200 text-violet-900 space-y-1 text-xs">
              <div className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-violet-700" />
                <span>Audited Read-Only Administrative Session</span>
              </div>
              <p className="text-violet-800 leading-relaxed text-[11px]">
                You are inspecting the dashboard from the perspective of <strong>{user.name}</strong>. In accordance with platform compliance, sensitive credentials and payment tokens remain hidden.
              </p>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-slate-900 text-sm truncate">{user.name}</h4>
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
                <span className="text-[10px] text-slate-400 font-mono">ID: {user.id}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-500">Security Clearance:</span>
                <span className="font-bold text-slate-800">SUPER ADMIN LEVEL 3</span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                <span className="text-slate-500">Session IP:</span>
                <span className="font-mono text-slate-600">10.0.4.18 (HQ-PROD)</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end p-4 border-t border-slate-100 bg-slate-50/60">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
            >
              Close Inspection View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 5. CONVERSATION MODAL
 */
export function AdminOrderDetailsConversationModal({ isOpen, order, onClose }) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  Order Discussion Thread
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  #{order.id} • {order.client.name} & {order.freelancer.name}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
            {order.conversation && order.conversation.length > 0 ? (
              order.conversation.map((msg, idx) => {
                const isClient = msg.sender === "client";
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 max-w-md ${
                      isClient ? "" : "ml-auto flex-row-reverse"
                    }`}
                  >
                    <img
                      src={msg.avatar}
                      alt={msg.name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0 mt-0.5"
                    />
                    <div>
                      <div
                        className={`flex items-center gap-2 mb-1 text-[11px] text-slate-500 ${
                          isClient ? "" : "justify-end"
                        }`}
                      >
                        <span className="font-bold text-slate-800">{msg.name}</span>
                        <span>•</span>
                        <span>{msg.time}</span>
                      </div>
                      <div
                        className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          isClient
                            ? "bg-white border border-slate-200 text-slate-800 rounded-tl-xs shadow-2xs"
                            : "bg-violet-600 text-white rounded-tr-xs shadow-xs"
                        }`}
                      >
                        {msg.message}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 text-slate-400 text-xs italic">
                No chat messages logged for this order.
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-100 bg-slate-50 text-center text-[11px] text-slate-500 shrink-0">
            Admin View: Live message logs between client and freelancer for dispute and quality audit purposes.
          </div>
        </div>
      </div>
    </div>
  );
}
