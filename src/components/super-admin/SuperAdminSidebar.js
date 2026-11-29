"use client";

import Link from "next/link";
import {
  AlertTriangle,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  FileText,
  Layers,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  UserCheck,
  Users,
  X,
  Zap,
} from "lucide-react";
import { ADMIN_SIDEBAR_ITEMS, SUPER_ADMIN_PROFILE } from "./adminOverviewData";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/ToastProvider";

export default function SuperAdminSidebar({
  activeNav = "overview",
  onNavClick,
  mobileOpen = false,
  onCloseMobile,
}) {
  const { logout } = useAuth();
  const { showToast } = useToast();

  function getIcon(name) {
    switch (name) {
      case "LayoutDashboard":
        return <LayoutDashboard className="w-4 h-4" />;
      case "Users":
        return <Users className="w-4 h-4" />;
      case "Briefcase":
        return <Briefcase className="w-4 h-4" />;
      case "UserCheck":
        return <UserCheck className="w-4 h-4" />;
      case "Package":
        return <Package className="w-4 h-4" />;
      case "Clock":
        return <Clock className="w-4 h-4" />;
      case "Layers":
        return <Layers className="w-4 h-4" />;
      case "ShoppingBag":
        return <ShoppingBag className="w-4 h-4" />;
      case "DollarSign":
        return <DollarSign className="w-4 h-4" />;
      case "Star":
        return <Star className="w-4 h-4" />;
      case "BarChart3":
        return <BarChart3 className="w-4 h-4" />;
      case "Settings":
        return <Settings className="w-4 h-4" />;
      case "FileText":
        return <FileText className="w-4 h-4" />;
      default:
        return <LayoutDashboard className="w-4 h-4" />;
    }
  }

  async function handleLogout() {
    showToast("Signing out of Super Admin Portal...", "info");
    if (logout) await logout();
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden animate-in fade-in duration-200"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200/90 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          {/* Logo & ADMIN PANEL Header */}
          <div className="h-20 px-6 flex items-center justify-between border-b border-slate-100 shrink-0">
            <Link href="/admin/dashboard" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black text-lg shadow-sm shadow-violet-500/20">
                G
              </div>
              <div className="flex flex-col">
                <span className="font-headline font-black text-lg tracking-tight text-slate-900 leading-none">
                  GigMarket
                </span>
                <span className="inline-flex items-center gap-1 mt-1 font-mono text-[9px] font-black tracking-wider text-violet-700 bg-violet-50 px-1.5 py-0.2 rounded border border-violet-200/60 uppercase">
                  ADMIN PANEL
                </span>
              </div>
            </Link>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Super Admin Status Tag */}
          <div className="px-5 py-3 border-b border-slate-100/80 bg-slate-50/60 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold text-slate-700">Root Governance</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[10px] font-bold">
              SUPER ADMIN
            </span>
          </div>

          {/* Navigation Links List */}
          <nav aria-label="Admin Navigation" className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            {ADMIN_SIDEBAR_ITEMS.map((item) => {
              const isActive = activeNav === item.id;

              return (
                <Link
                  key={item.id}
                  href={item.href || "#"}
                  onClick={() => {
                    if (onNavClick) onNavClick(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition cursor-pointer text-left ${
                    isActive
                      ? "bg-violet-600 text-white shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? "text-white" : "text-slate-400"}>
                      {getIcon(item.icon)}
                    </span>
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : item.badgeColor || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Super Admin Profile & Logout */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 shrink-0 space-y-3">
          <div className="flex items-center gap-3">
            <img
              src={SUPER_ADMIN_PROFILE.avatar}
              alt={SUPER_ADMIN_PROFILE.name}
              className="w-10 h-10 rounded-2xl object-cover ring-2 ring-violet-200 shadow-2xs"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-slate-900 truncate">
                {SUPER_ADMIN_PROFILE.name}
              </h4>
              <p className="text-[11px] text-violet-700 font-semibold truncate">
                {SUPER_ADMIN_PROFILE.role}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-slate-200 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-slate-600 text-xs font-semibold transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
