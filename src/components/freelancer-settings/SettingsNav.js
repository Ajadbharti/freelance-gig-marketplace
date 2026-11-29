"use client";

import {
  Bell,
  Briefcase,
  Code2,
  FileText,
  FolderKanban,
  ShieldCheck,
  User,
} from "lucide-react";
import { SETTINGS_TABS } from "./settingsData";

export default function SettingsNav({ activeTab, onSelectTab }) {
  function getTabIcon(id) {
    switch (id) {
      case "public-profile":
        return <User className="w-4 h-4" />;
      case "personal-info":
        return <FileText className="w-4 h-4" />;
      case "professional":
        return <Briefcase className="w-4 h-4" />;
      case "skills-languages":
        return <Code2 className="w-4 h-4" />;
      case "portfolio":
        return <FolderKanban className="w-4 h-4" />;
      case "security":
        return <ShieldCheck className="w-4 h-4" />;
      case "notifications":
        return <Bell className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-2 shadow-xs">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        {SETTINGS_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition cursor-pointer shrink-0 ${
                isActive
                  ? "bg-violet-600 text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
              }`}
            >
              <span className={isActive ? "text-white" : "text-slate-400"}>
                {getTabIcon(tab.id)}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
