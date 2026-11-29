"use client";

import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  DollarSign,
  FolderKanban,
  HelpCircle,
  Home,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Package,
  PlusCircle,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  User,
  X,
  Zap,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/ToastProvider";
import { FREELANCER_PROFILE } from "./freelancerData";

export const FREELANCER_SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, href: "/dashboard/freelancer" },
  { id: "my-gigs", label: "My Gigs", icon: Briefcase, href: "/dashboard/freelancer/gigs", badge: "8" },
  { id: "create-gig", label: "Create New Gig", icon: PlusCircle, href: "/dashboard/freelancer/gigs/new", isCta: true },
  { id: "orders", label: "Orders", icon: ShoppingBag, href: "/dashboard/freelancer/orders", badge: "3", badgeColor: "bg-amber-100 text-amber-800" },
  { id: "earnings", label: "Earnings", icon: DollarSign, href: "/dashboard/freelancer/earnings" },
  { id: "messages", label: "Messages", icon: MessageSquare, href: "/dashboard/freelancer/messages", badge: "2", badgeColor: "bg-violet-600 text-white" },
  { id: "reviews", label: "Reviews", icon: Star, href: "/dashboard/freelancer/reviews" },
  { id: "portfolio", label: "My Portfolio", icon: FolderKanban, href: "/dashboard/freelancer/portfolio" },
  { id: "settings", label: "Profile Settings", icon: Settings, href: "/dashboard/freelancer/settings" },
];

export default function FreelancerDashboardSidebar({
  activeNav = "overview",
  onNavClick,
  mobileOpen = false,
  onCloseMobile,
}) {
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const displayName = user?.name || FREELANCER_PROFILE.name;
  const displayAvatar = user?.avatar || FREELANCER_PROFILE.avatar;
  const displayLevel = user?.isVerified ? "Verified Specialist" : FREELANCER_PROFILE.level;
  const initials = displayName
    .trim()
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "SP";

  async function handleLogout() {
    showToast("Signing out of Freelancer Portal...", "info");
    if (logout) await logout();
    window.location.href = "/login";
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden animate-in fade-in duration-200"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200/90 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Brand Header */}
          <div className="h-18 px-6 flex items-center justify-between border-b border-slate-100">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/25">
                <Zap className="h-5 w-5 fill-white text-white" />
              </div>
              <div>
                <span className="font-headline text-lg font-bold tracking-tight text-slate-900">
                  GigMarket
                </span>
                <span className="block text-[10px] font-mono font-bold tracking-wider text-violet-600 uppercase">
                  Freelancer Hub
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="p-4 space-y-1">
            <p className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans">
              Main Navigation
            </p>

            <nav className="space-y-1">
              {FREELANCER_SIDEBAR_ITEMS.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeNav === item.id;

                const className = `w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  item.isCta
                    ? "text-violet-700 bg-violet-50/80 hover:bg-violet-100/80 border border-violet-200/70 font-bold"
                    : isActive
                    ? "bg-violet-600 text-white shadow-md shadow-violet-500/20 font-bold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
                }`;

                const content = (
                  <>
                    <div className="flex items-center gap-3">
                      <IconComponent
                        className={`w-4 h-4 ${
                          isActive
                            ? "text-white"
                            : item.isCta
                            ? "text-violet-600"
                            : "text-slate-400"
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white"
                            : item.badgeColor || "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                );

                if (item.href && item.href.startsWith("/")) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        if (onNavClick) onNavClick(item.id);
                        if (onCloseMobile) onCloseMobile();
                      }}
                      className={className}
                    >
                      {content}
                    </Link>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (onNavClick) onNavClick(item.id);
                      if (onCloseMobile) onCloseMobile();
                    }}
                    className={className}
                  >
                    {content}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Escrow Assurance Box */}
          <div className="p-4 mx-4 my-2 rounded-2xl bg-gradient-to-br from-violet-50/80 to-indigo-50/50 border border-violet-100 space-y-2">
            <div className="flex items-center gap-2 text-violet-700 font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Escrow Protected Payouts</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Every milestone is funded upfront by clients. Your payouts are 100% guaranteed upon delivery.
            </p>
          </div>
        </div>

        {/* Sidebar Footer: Specialist Profile & Logout */}
        <div className="p-4 border-t border-slate-100 space-y-2">
          <div className="flex items-center gap-3 p-2 rounded-2xl bg-slate-50 border border-slate-200/60">
            {displayAvatar ? (
              <img
                src={displayAvatar}
                alt={displayName}
                className="h-10 w-10 shrink-0 rounded-xl object-cover border border-slate-200"
              />
            ) : (
              <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-headline text-xs font-bold flex items-center justify-center">
                {initials}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-slate-900 truncate">
                {displayName}
              </p>
              <p className="text-[10px] text-emerald-600 font-bold truncate">
                {displayLevel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
