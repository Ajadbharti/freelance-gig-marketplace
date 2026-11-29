"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Bell, ChevronDown, LayoutDashboard, LogOut, Menu, Search, Settings, User, X, Zap } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/ToastProvider";
import { NAV_CATEGORIES } from "@/data/categories";
import SafeImage from "@/components/ui/SafeImage";

const emptySubscribe = () => () => {};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const userRef = useRef(null);

  // Determine current active category from search params if on explore or gigs
  const currentCat = searchParams?.get("category") || "";

  const isAuthPage =
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password" ||
    pathname.startsWith("/freelancer") ||
    pathname.startsWith("/client") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/account") ||
    pathname.startsWith("/auth");

  useEffect(() => {
    function handleClick(e) {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    }
    function handleKey(e) {
      if (e.key === "Escape") setUserOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  }

  async function handleLogout() {
    setUserOpen(false);
    await logout();
    showToast("Signed out successfully.", "info");
    router.push("/login");
  }

  const dashboardHref =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "freelancer"
      ? "/freelancer/dashboard"
      : "/client/dashboard";

  // Hide global navbar on dedicated portal pages and auth forms
  if (isAuthPage) {
    return null;
  }

  const isExploreActive = pathname.startsWith("/explore") || pathname.startsWith("/gigs");
  const isOrdersActive = pathname.startsWith("/orders") || pathname.startsWith("/client/orders");
  const isMessagesActive = pathname.startsWith("/messages") || pathname.startsWith("/client/messages");

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      {/* Top Main Navigation Bar */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        
        {/* Left: Brand Logo & Desktop Search */}
        <div className="flex items-center gap-6 lg:gap-8 flex-1 max-w-2xl">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 transition"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/25 group-hover:scale-105 transition-transform duration-200">
              <Zap className="w-5 h-5 fill-current" />
            </span>
            <span className="font-headline text-2xl font-bold tracking-tight text-slate-900">
              Gig<span className="text-violet-600">Market</span>
            </span>
          </Link>

          {/* Search Bar */}
          <div className="hidden sm:block flex-1 max-w-md">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2 text-xs focus-within:border-violet-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-violet-500/10 transition-all"
            >
              <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services, talent, or gigs..."
                className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none font-sans text-xs"
              />
              <button
                type="submit"
                className="ml-2 px-3 py-1 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-xs font-semibold transition"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Right Nav Links & User Section */}
        <div className="flex items-center gap-3 sm:gap-4">
          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-slate-600">
            <Link
              href="/explore"
              className={`transition hover:text-violet-600 ${
                isExploreActive ? "text-violet-600 font-bold" : "text-slate-600"
              }`}
            >
              Explore Gigs
            </Link>

            {mounted && user && (
              <>
                <Link
                  href={user.role === "client" ? "/client/orders" : user.role === "freelancer" ? "/freelancer/orders" : "/admin/orders"}
                  className={`transition hover:text-violet-600 ${
                    isOrdersActive ? "text-violet-600 font-bold" : "text-slate-600"
                  }`}
                >
                  My Orders
                </Link>

                <Link
                  href={user.role === "client" ? "/client/messages" : user.role === "freelancer" ? "/freelancer/messages" : "/admin/dashboard"}
                  className={`transition hover:text-violet-600 ${
                    isMessagesActive ? "text-violet-600 font-bold" : "text-slate-600"
                  }`}
                >
                  Messages
                </Link>
              </>
            )}
          </nav>

          {/* User Controls */}
          {mounted && user ? (
            <div className="flex items-center gap-3">
              {/* Dashboard Quick Pill */}
              <Link
                href={dashboardHref}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-50 border border-violet-200 text-xs font-semibold text-violet-700 hover:bg-violet-100 transition shadow-2xs"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-violet-600" />
                <span>Dashboard</span>
              </Link>

              {/* User Dropdown */}
              <div className="relative" ref={userRef}>
                <button
                  type="button"
                  onClick={() => setUserOpen((v) => !v)}
                  className="flex items-center gap-2 p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition cursor-pointer"
                  aria-label="User menu"
                  aria-expanded={userOpen}
                >
                  {user.avatar ? (
                    <SafeImage
                      src={user.avatar}
                      alt={user.name || "User"}
                      className="h-8 w-8 rounded-lg object-cover ring-1 ring-violet-500/20"
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-bold text-xs shadow-xs">
                      {user.initials || "U"}
                    </div>
                  )}
                  <span className="hidden sm:inline font-sans text-xs font-semibold text-slate-800 max-w-[100px] truncate">
                    {user.name || "My Account"}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                </button>

                {userOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-900/5 z-50 animate-in fade-in-50 zoom-in-95 duration-150"
                  >
                    <div className="pb-3 border-b border-slate-100">
                      <p className="font-sans text-sm font-bold text-slate-900 truncate">{user.name}</p>
                      <p className="font-sans text-xs text-slate-500 truncate mt-0.5">{user.email}</p>
                      <span className="mt-2 inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-violet-50 text-violet-700 border border-violet-100">
                        {user.role === "admin" ? "Super Admin" : user.role === "freelancer" ? "Freelancer" : "Client"}
                      </span>
                    </div>

                    <div className="py-2 space-y-1">
                      <Link
                        href={dashboardHref}
                        onClick={() => setUserOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-violet-700 hover:bg-violet-50/70 transition"
                      >
                        <LayoutDashboard className="h-4 w-4 text-violet-600" />
                        <span>Go to Dashboard</span>
                      </Link>

                      <Link
                        href={user.role === "client" ? "/client/account" : user.role === "freelancer" ? "/freelancer/settings" : "/admin/settings"}
                        onClick={() => setUserOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-violet-700 hover:bg-violet-50/70 transition"
                      >
                        <Settings className="h-4 w-4 text-slate-400" />
                        <span>Account Settings</span>
                      </Link>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/login"
                className="px-3.5 py-2 font-sans text-xs font-semibold text-slate-700 hover:text-violet-600 transition"
              >
                Log In
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-sans text-xs font-semibold rounded-xl shadow-md shadow-violet-500/20 hover:from-violet-700 hover:to-indigo-700 transition"
              >
                Join GigMarket
              </Link>
            </div>
          )}

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subcategory Technical Strip - Modern Horizontal Scrollable Pills */}
      <div className="border-t border-slate-200/80 bg-slate-50/60">
        <div className="mx-auto flex h-11 max-w-7xl items-center overflow-x-auto px-4 sm:px-6 lg:px-8 scrollbar-none gap-2">
          <Link
            href="/explore"
            className={`px-3 py-1 text-xs font-semibold rounded-lg whitespace-nowrap transition ${
              !currentCat || currentCat === "all"
                ? "bg-violet-600 text-white shadow-xs"
                : "text-slate-600 hover:text-violet-700 hover:bg-white"
            }`}
          >
            All Services
          </Link>
          {NAV_CATEGORIES.map((cat) => {
            const isActive = currentCat === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={`/explore?category=${cat.slug}`}
                className={`px-3 py-1 text-xs font-semibold rounded-lg whitespace-nowrap transition ${
                  isActive
                    ? "bg-violet-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-violet-700 hover:bg-white"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 lg:hidden space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex h-10">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className="h-full flex-1 rounded-l-xl border border-slate-200 bg-slate-50 px-3.5 text-xs text-slate-800 focus:outline-none focus:border-violet-600"
            />
            <button
              type="submit"
              className="bg-violet-600 hover:bg-violet-700 text-white px-4 text-xs font-semibold rounded-r-xl transition"
            >
              Search
            </button>
          </form>

          <div className="space-y-1 font-sans text-sm">
            <Link
              href="/explore"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-violet-700 font-semibold"
            >
              Explore Gigs
            </Link>
            {user && (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-xl text-violet-700 bg-violet-50 font-bold"
                >
                  Go to Dashboard
                </Link>
                <Link
                  href={user.role === "client" ? "/client/orders" : "/freelancer/orders"}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50"
                >
                  My Orders
                </Link>
                <Link
                  href={user.role === "client" ? "/client/messages" : "/freelancer/messages"}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50"
                >
                  Messages
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
