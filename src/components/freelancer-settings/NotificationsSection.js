"use client";

import { useState } from "react";
import {
  Bell,
  CheckCircle2,
  Clock,
  DollarSign,
  Mail,
  MessageSquare,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function NotificationsSection({ initialNotifications, onSave }) {
  const { showToast } = useToast();

  const [notifs, setNotifs] = useState({
    orderNotifications: initialNotifications.orderNotifications ?? true,
    newMessages: initialNotifications.newMessages ?? true,
    deliveryReminders: initialNotifications.deliveryReminders ?? true,
    reviewNotifications: initialNotifications.reviewNotifications ?? true,
    paymentUpdates: initialNotifications.paymentUpdates ?? true,
    promotionalEmails: initialNotifications.promotionalEmails ?? false,
  });

  function handleToggle(key) {
    setNotifs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function handleSaveAll() {
    onSave?.(notifs);
    showToast("Notification preferences updated!", "success");
  }

  const items = [
    {
      key: "orderNotifications",
      title: "New Order Notifications",
      description: "Receive instant push alerts and emails whenever a client places a new order or accepts a custom offer.",
      icon: ShoppingBag,
    },
    {
      key: "newMessages",
      title: "New Messages & Chat Inquiries",
      description: "Get notified immediately when prospective clients send inquiries or active clients reply in project chats.",
      icon: MessageSquare,
    },
    {
      key: "deliveryReminders",
      title: "Delivery Deadlines & Reminders",
      description: "Receive 24-hour and 6-hour advance alerts prior to scheduled contract delivery milestones.",
      icon: Clock,
    },
    {
      key: "reviewNotifications",
      title: "Review & Feedback Alerts",
      description: "Be alerted as soon as a client posts a review or leaves private feedback on completed contracts.",
      icon: Star,
    },
    {
      key: "paymentUpdates",
      title: "Escrow & Payout Updates",
      description: "Get notifications when funds are deposited into escrow, milestones released, or bank transfers initiated.",
      icon: DollarSign,
    },
    {
      key: "promotionalEmails",
      title: "Marketplace Updates & Seller Tips",
      description: "Periodic newsletters with marketplace tips, seasonal demand spikes, and platform product releases.",
      icon: Sparkles,
    },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-7">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-headline flex items-center gap-2">
            <Bell className="w-5 h-5 text-violet-600" />
            <span>Notification Preferences</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Select what events trigger emails, in-app notifications, and mobile push alerts.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveAll}
          className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer self-start sm:self-center"
        >
          Save Preferences
        </button>
      </div>

      {/* Toggle List */}
      <div className="divide-y divide-slate-100">
        {items.map((item) => {
          const Icon = item.icon;
          const isEnabled = notifs[item.key];

          return (
            <div
              key={item.key}
              className="py-4 sm:py-5 flex items-start justify-between gap-4 first:pt-0 last:pb-0"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-9 h-9 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-violet-600 shrink-0 shadow-2xs mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* iOS style toggle switch */}
              <button
                type="button"
                role="switch"
                aria-checked={isEnabled}
                onClick={() => handleToggle(item.key)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 ${
                  isEnabled ? "bg-violet-600" : "bg-slate-200"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    isEnabled ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
