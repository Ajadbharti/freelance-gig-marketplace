"use client";

import { useState, useEffect } from "react";
import { Check, Edit3, Info, X } from "lucide-react";

export default function AdminOrderStatusUpdateModal({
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
      // Suggest next logical status
      if (order.status === "Pending") setSelectedStatus("In Progress");
      else if (order.status === "In Progress") setSelectedStatus("Delivered");
      else if (order.status === "Delivered") setSelectedStatus("Completed");
      else if (order.status === "Revision Requested") setSelectedStatus("Delivered");
      else setSelectedStatus(order.status);
      setReason("");
    }
  }, [order, isOpen]);

  if (!isOpen || !order) return null;

  const validOptions = [
    { value: "Pending", label: "Pending Acceptance" },
    { value: "In Progress", label: "In Progress (Development Active)" },
    { value: "Delivered", label: "Delivered (Awaiting Client Approval)" },
    { value: "Revision Requested", label: "Revision Requested" },
    { value: "Completed", label: "Completed (Release Escrow Funds)" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      onConfirmUpdate(order.id, selectedStatus, reason);
      setIsSubmitting(false);
      onClose();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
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

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Current Status Pill */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs">
              <span className="text-slate-500">Current Status:</span>
              <span className="font-bold text-slate-900">{order.status}</span>
            </div>

            {/* Next Status Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                New Order Status <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition cursor-pointer"
              >
                {validOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Admin Override Reason / Note */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Admin Audit Note <span className="text-slate-400 normal-case font-normal">(optional)</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                placeholder="Explain the reason for this administrative status transition..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
              />
            </div>

            {/* Notification Checkbox */}
            <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-600 select-none">
              <input
                type="checkbox"
                checked={notifyUsers}
                onChange={(e) => setNotifyUsers(e.target.checked)}
                className="w-4 h-4 rounded-md border-slate-300 text-violet-600 focus:ring-violet-500"
              />
              <span>Send automated notification email to both parties</span>
            </label>

            {/* Actions */}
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
                <span>{isSubmitting ? "Updating..." : "Confirm Update"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
