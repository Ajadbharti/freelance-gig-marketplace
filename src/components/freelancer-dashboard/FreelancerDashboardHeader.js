"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Bell,
  Check,
  ChevronDown,
  Globe,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Settings,
  ShieldCheck,
  User,
  Zap,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/ToastProvider";
import { FREELANCER_PROFILE } from "./freelancerData";

export default function FreelancerDashboardHeader({ onOpenMobile }) {
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const displayName = user?.name || FREELANCER_PROFILE.name;
  const displayEmail = user?.email || FREELANCER_PROFILE.email;
  const displayAvatar = user?.avatar || FREELANCER_PROFILE.avatar;
  const displayLevel = user?.isVerified ? "Verified Specialist" : FREELANCER_PROFILE.level;
  const initials = displayName
    .trim()
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "SP";

  const [searchQuery, setSearchQuery] = useState("");
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const profileRef = useRef(null);
  const notifRef = useRef(null);

  const notifications = [
    {
      id: "n-1",
      title: "New Order Received!",
      desc: "John Doe placed an order for 'Full-Stack SaaS Platform' ($280).",
      time: "10m ago",
      unread: true,
    },
    {
      id: "n-2",
      title: "Escrow Milestone Released",
      desc: "Client approved milestone delivery for #ORD-8650 ($320).",
      time: "2h ago",
      unread: true,
    },
    {
      id: "n-3",
      title: "New 5-Star Review Received",
      desc: "Michael Torres left a 5.0 rating: 'Alex is in the top 1%...'",
      time: "1d ago",
      unread: false,
    },
  ];

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleLogout() {
    showToast("Signing out...", "info");
    if (logout) await logout();
    window.location.href = "/login";
  }

  return (
    <header className="sticky top-0 z-30 h-18 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      
      {/* Left: Mobile Menu & Search Input */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          type="button"
          onClick={onOpenMobile}
          className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition cursor-pointer"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search */}
        <div className="relative w-full flex items-center rounded-2xl border border-slate-200 bg-slate-50/80 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition-all">
          <Search className="w-4 h-4 text-slate-400 ml-3.5 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search orders, clients, or gigs..."
            className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Right Actions: Notification Bell & Profile Dropdown */}
      <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
        
        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotificationsOpen((prev) => !prev)}
            className="relative p-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition cursor-pointer shadow-2xs"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-violet-600 ring-2 ring-white animate-pulse" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-3xl bg-white border border-slate-200 shadow-2xl p-4 space-y-3 z-50 animate-in fade-in duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="font-headline text-sm font-bold text-slate-900">
                  Freelancer Notifications
                </span>
                <span className="text-[10px] font-mono font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md">
                  2 New
                </span>
              </div>

              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto space-y-1">
                {notifications.map((n) => (
                  <div key={n.id} className="py-2.5 flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 border border-violet-100 mt-0.5">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="font-sans text-xs font-bold text-slate-900 truncate">
                        {n.title}
                      </p>
                      <p className="text-[11px] text-slate-500 leading-snug">
                        {n.desc}
                      </p>
                      <span className="text-[10px] text-slate-400 font-mono block">
                        {n.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition cursor-pointer shadow-2xs"
          >
            <div className="relative">
              {displayAvatar ? (
                <img
                  src={displayAvatar}
                  alt={displayName}
                  className="h-8 w-8 rounded-xl object-cover border border-slate-200"
                />
              ) : (
                <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-headline text-xs font-bold flex items-center justify-center">
                  {initials}
                </div>
              )}
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            </div>

            <div className="hidden sm:block text-left min-w-0 pr-1">
              <p className="text-xs font-bold text-slate-900 leading-none truncate">
                {displayName}
              </p>
              <span className="text-[10px] text-emerald-600 font-mono font-bold leading-none block mt-1">
                {displayLevel}
              </span>
            </div>

            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-3xl bg-white border border-slate-200 shadow-2xl p-2 space-y-1 z-50 animate-in fade-in duration-150">
              <div className="p-3 border-b border-slate-100">
                <p className="font-headline text-xs font-bold text-slate-900">
                  {displayName}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {displayEmail}
                </p>
              </div>

              <Link
                href="/freelancers/profile"
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                <User className="w-4 h-4 text-slate-400" />
                <span>Public Portfolio Profile</span>
              </Link>

              <Link
                href="/account"
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                <Settings className="w-4 h-4 text-slate-400" />
                <span>Account Settings</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}
