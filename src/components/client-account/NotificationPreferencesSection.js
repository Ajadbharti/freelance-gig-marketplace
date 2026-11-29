"use client";

import { useState } from "react";
import { Bell, Check, Save } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function NotificationPreferencesSection() {
  const { showToast } = useToast();

  const [prefs, setPrefs] = useState({
    orderUpdates: true,
    newMessages: true,
    deliveryAlerts: true,
    reviewReminders: true,
    promotionalEmails: false,
  });

  const [isSaving, setIsSaving] = useState(false);

  function handleToggle(key) {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleSave(e) {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showToast("Notification preferences updated successfully!", "success");
    }, 500);
  }

  const items = [
    {
      key: "orderUpdates",
      title: "Order Updates",
      desc: "Receive real-time notifications on milestone submissions, escrow deposits, and contract activations.",
    },
    {
      key: "newMessages",
      title: "New Direct Messages",
      desc: "Instant alerts when a freelancer sends a message or replies to your project inquiry.",
    },
    {
      key: "deliveryAlerts",
      title: "Delivery Notifications",
      desc: "Alerts when finished project deliverables and vector packages are uploaded for review.",
    },
    {
      key: "reviewReminders",
      title: "Review Reminders",
      desc: "Gentle reminders to rate completed orders before the 14-day feedback window expires.",
    },
    {
      key: "promotionalEmails",
      title: "Marketplace Digest & Promotions",
      desc: "Weekly curations of top-rated talent, marketplace deals, and category highlights.",
    },
  ];

  return (
    <section id="section-notifications" className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-violet-600" />
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Notification Preferences
          </h3>
        </div>
        <p className="font-sans text-xs text-slate-500 mt-0.5">
          Choose which notifications you wish to receive via email and in-app alerts.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="divide-y divide-slate-100">
          {items.map((item) => {
            const isChecked = prefs[item.key];

            return (
              <div
                key={item.key}
                onClick={() => handleToggle(item.key)}
                className="py-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/60 -mx-4 px-4 rounded-2xl transition"
              >
                <div className="space-y-0.5 min-w-0 pr-4">
                  <h4 className="font-sans text-xs sm:text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="font-sans text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Custom Toggle Switch */}
                <div
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    isChecked ? "bg-violet-600" : "bg-slate-200"
                  }`}
                  role="switch"
                  aria-checked={isChecked}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                      isChecked ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end pt-3 border-t border-slate-100">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-md shadow-violet-500/20 transition cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isSaving ? "Saving Preferences..." : "Save Preferences"}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
