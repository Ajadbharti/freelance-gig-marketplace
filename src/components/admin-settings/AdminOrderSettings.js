"use client";

import { Package, Clock, RefreshCw, AlertTriangle, ShieldCheck, Save, RotateCcw } from "lucide-react";

export default function AdminOrderSettings({
  data,
  onChange,
  onSave,
  onReset,
  isSaving = false,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
            <Package className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            Order Fulfillment, Revisions & Dispute Rules
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Define automated delivery countdown reminders, revision caps, automatic order completion timelines, and dispute escalation windows.
        </p>
      </div>

      <div className="space-y-6">
        {/* Core Order Policies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Automatic Order Completion */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-violet-600" />
              <span>Automatic Order Completion (Days)</span>
            </label>
            <input
              type="number"
              min={1}
              max={14}
              value={data.autoCompleteDays || 3}
              onChange={(e) =>
                onChange("autoCompleteDays", parseInt(e.target.value) || 3)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Orders automatically mark completed after this period if client does not request a revision or open a dispute.
            </span>
          </div>

          {/* Default Delivery Reminder */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-violet-600" />
              <span>Seller Delivery Reminder (Hours Before Due)</span>
            </label>
            <select
              value={data.deliveryReminderHours || 24}
              onChange={(e) =>
                onChange("deliveryReminderHours", parseInt(e.target.value) || 24)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
            >
              <option value={12}>12 Hours Before Deadline</option>
              <option value={24}>24 Hours Before Deadline (Default)</option>
              <option value={48}>48 Hours Before Deadline</option>
              <option value={72}>72 Hours Before Deadline</option>
            </select>
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Triggers automated push and email alert to the freelancer.
            </span>
          </div>
        </div>

        {/* Revisions & Cancellations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Allowed Revisions Default */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-violet-600" />
              <span>Standard Allowed Revisions</span>
            </label>
            <input
              type="number"
              min={1}
              max={10}
              value={data.allowedRevisionsDefault || 3}
              onChange={(e) =>
                onChange("allowedRevisionsDefault", parseInt(e.target.value) || 3)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Suggested default revision limit when freelancers publish new gig tiers.
            </span>
          </div>

          {/* Cancellation Grace Period */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>Buyer Instant Cancellation Grace Period (Minutes)</span>
            </label>
            <input
              type="number"
              min={15}
              max={1440}
              step={15}
              value={data.cancellationGraceMinutes || 120}
              onChange={(e) =>
                onChange("cancellationGraceMinutes", parseInt(e.target.value) || 120)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Clients can instantly cancel without penalties before freelancer accepts the order.
            </span>
          </div>
        </div>

        {/* Dispute Resolution Window */}
        <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
          <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-violet-600" />
            <span>Admin Dispute Mediation Window (Hours)</span>
          </label>
          <input
            type="number"
            min={24}
            max={168}
            step={12}
            value={data.disputeMediationWindowHours || 48}
            onChange={(e) =>
              onChange("disputeMediationWindowHours", parseInt(e.target.value) || 48)
            }
            className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 max-w-sm"
          />
          <span className="text-[11px] text-slate-400 mt-1.5 block">
            Maximum SLA target for Super Admin staff to intervene in client-freelancer order disputes.
          </span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Section</span>
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 shadow-xs shadow-violet-500/20 transition cursor-pointer disabled:opacity-60"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? "Saving..." : "Save Order Settings"}</span>
        </button>
      </div>
    </div>
  );
}
