"use client";

import {
  AlertTriangle,
  Bell,
  Camera,
  KeyRound,
  Lock,
  ShieldCheck,
  User,
} from "lucide-react";

export const SETTINGS_TABS = [
  { id: "personal", label: "Personal Information", icon: User },
  { id: "photo", label: "Profile Photo", icon: Camera },
  { id: "password", label: "Change Password", icon: Lock },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Privacy & Security", icon: ShieldCheck },
  { id: "danger", label: "Delete Account", icon: AlertTriangle, isDanger: true },
];

export default function AccountSettingsNav({
  activeTab = "personal",
  onTabChange,
}) {
  return (
    <div className="border-b border-slate-200/90 bg-white rounded-3xl p-2 shadow-xs overflow-x-auto">
      <nav className="flex items-center gap-1 min-w-max">
        {SETTINGS_TABS.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                isActive
                  ? tab.isDanger
                    ? "bg-rose-600 text-white shadow-sm font-bold"
                    : "bg-violet-600 text-white shadow-sm font-bold"
                  : tab.isDanger
                  ? "text-rose-600 hover:bg-rose-50"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <IconComponent
                className={`w-4 h-4 ${
                  isActive
                    ? "text-white"
                    : tab.isDanger
                    ? "text-rose-500"
                    : "text-slate-400"
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
