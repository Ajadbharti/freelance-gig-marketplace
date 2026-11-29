"use client";

import { Bell, UserPlus, Package, Clock, DollarSign, Star, ShieldAlert, Save, RotateCcw } from "lucide-react";

export default function AdminNotificationSettings({
  data,
  onChange,
  onSave,
  onReset,
  isSaving = false,
}) {
  const notificationsList = [
    {
      key: "notifyNewUserRegistration",
      label: "New User Registration Alerts",
      description: "Receive instant email and in-app notifications whenever a new client or freelancer registers.",
      icon: UserPlus,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
    {
      key: "notifyNewGigSubmission",
      label: "New Gig Submission Alerts",
      description: "Notify admins when a freelancer creates a new gig requiring catalog review.",
      icon: Package,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      key: "notifyGigApprovalRequests",
      label: "Gig Approval Escalations",
      description: "Alert moderation team when a submitted gig remains in review queue over 24 hours.",
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      key: "notifyNewOrders",
      label: "New Order Placements",
      description: "Real-time alerts for high-value orders and enterprise contract creations.",
      icon: Package,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      key: "notifyPaymentUpdates",
      label: "Payment & Escrow Status Events",
      description: "Disbursement confirmations, refund requests, and chargeback notifications.",
      icon: DollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      key: "notifyReportedReviews",
      label: "Reported Review & Feedback Flags",
      description: "Immediate notification when a freelancer or client reports defamatory review content.",
      icon: Star,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      key: "notifySecurityAlerts",
      label: "Platform Security & Anomaly Alerts",
      description: "Urgent alerts on suspicious login bursts, brute-force attempts, or unauthorized admin actions.",
      icon: ShieldAlert,
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
            <Bell className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            Admin Notification & Dispatch Channels
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Select which platform events, moderation alerts, and security incidents trigger real-time notices to the Super Admin portal and administrative inbox.
        </p>
      </div>

      <div className="space-y-4">
        {notificationsList.map((item) => {
          const IconComponent = item.icon;
          const isEnabled = Boolean(data[item.key]);

          return (
            <div
              key={item.key}
              className="flex items-start justify-between p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:bg-slate-50 transition gap-4"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-xl ${item.bg} ${item.color} flex items-center justify-center shrink-0 border border-slate-200/60 mt-0.5`}
                >
                  <IconComponent className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-slate-900 text-xs block">
                    {item.label}
                  </span>
                  <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                <input
                  type="checkbox"
                  checked={isEnabled}
                  onChange={(e) => onChange(item.key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
              </label>
            </div>
          );
        })}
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
          <span>{isSaving ? "Saving..." : "Save Notification Preferences"}</span>
        </button>
      </div>
    </div>
  );
}
