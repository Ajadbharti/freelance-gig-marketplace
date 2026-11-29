"use client";

import {
  Sliders,
  ShoppingBag,
  Percent,
  Package,
  DollarSign,
  Users,
  Bell,
  Shield,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { SETTINGS_NAV_ITEMS } from "./adminSettingsData";

export default function AdminSettingsNav({
  activeTab = "general",
  onSelectTab,
  isMaintenanceMode = false,
}) {
  function getIcon(iconName, isDestructive, isActive) {
    const iconClass = "w-4 h-4";
    switch (iconName) {
      case "Sliders":
        return <Sliders className={iconClass} />;
      case "ShoppingBag":
        return <ShoppingBag className={iconClass} />;
      case "Percent":
        return <Percent className={iconClass} />;
      case "Package":
        return <Package className={iconClass} />;
      case "DollarSign":
        return <DollarSign className={iconClass} />;
      case "Users":
        return <Users className={iconClass} />;
      case "Bell":
        return <Bell className={iconClass} />;
      case "Shield":
        return <Shield className={iconClass} />;
      case "AlertTriangle":
        return <AlertTriangle className={iconClass} />;
      default:
        return <Sliders className={iconClass} />;
    }
  }

  return (
    <>
      {/* Mobile / Tablet Horizontal Pill Scroll */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {SETTINGS_NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          const isDestructive = item.isDestructive;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition cursor-pointer border ${
                isActive
                  ? isDestructive
                    ? "bg-amber-50 text-amber-900 border-amber-300 shadow-2xs"
                    : "bg-violet-600 text-white border-violet-600 shadow-xs shadow-violet-500/20"
                  : isDestructive
                  ? "bg-amber-50/50 text-amber-700 border-amber-200"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {getIcon(item.icon, isDestructive, isActive)}
              <span>{item.label}</span>
              {item.id === "maintenance" && isMaintenanceMode && (
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              )}
            </button>
          );
        })}
      </div>

      {/* Desktop Vertical Menu */}
      <nav className="hidden lg:block w-72 shrink-0 space-y-1.5">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-3 shadow-2xs space-y-1">
          <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Settings Navigation
          </div>

          {SETTINGS_NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const isDestructive = item.isDestructive;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-left transition cursor-pointer group ${
                  isActive
                    ? isDestructive
                      ? "bg-amber-50 text-amber-900 border border-amber-300 shadow-2xs font-bold"
                      : "bg-violet-50/90 text-violet-800 border border-violet-200 shadow-2xs font-bold"
                    : isDestructive
                    ? "text-amber-700 hover:bg-amber-50/60"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                      isActive
                        ? isDestructive
                          ? "bg-amber-600 text-white"
                          : "bg-violet-600 text-white"
                        : isDestructive
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {getIcon(item.icon, isDestructive, isActive)}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs truncate">{item.label}</span>
                      {item.id === "maintenance" && isMaintenanceMode && (
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping shrink-0" />
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-normal line-clamp-1 block">
                      {item.description}
                    </span>
                  </div>
                </div>

                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition ${
                    isActive
                      ? isDestructive
                        ? "text-amber-600 translate-x-0.5"
                        : "text-violet-600 translate-x-0.5"
                      : "text-slate-300 opacity-0 group-hover:opacity-100"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
