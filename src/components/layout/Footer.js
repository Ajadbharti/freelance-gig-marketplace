"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, ShieldCheck } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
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
    pathname.startsWith("/account");

  if (isAuthPage) {
    return null;
  }

  return (
    <footer className="border-t border-slate-200/90 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          {/* Column 1: Brand Info */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/25">
                <Zap className="w-4 h-4 fill-current" />
              </span>
              <span className="font-headline text-2xl font-bold tracking-tight text-slate-900">
                Gig<span className="text-violet-600">Market</span>
              </span>
            </Link>

            <p className="font-sans text-sm text-slate-500 max-w-sm leading-relaxed">
              The premier freelance marketplace for engineering, design, and digital innovation. Contracting under secure simulated milestone escrow.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-violet-600" />
              <span>Simulated Escrow Protection Active</span>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
              <li>
                <Link href="/explore?category=web-development" className="transition hover:text-violet-600">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/explore?category=graphics-design" className="transition hover:text-violet-600">
                  Graphics & Design
                </Link>
              </li>
              <li>
                <Link href="/explore?category=data-ai" className="transition hover:text-violet-600">
                  Data & AI
                </Link>
              </li>
              <li>
                <Link href="/explore?category=programming-technology" className="transition hover:text-violet-600">
                  Programming & Tech
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: For Clients */}
          <div>
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
              For Clients
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
              <li>
                <Link href="/explore" className="transition hover:text-violet-600">
                  Explore Services
                </Link>
              </li>
              <li>
                <Link href="/client/dashboard" className="transition hover:text-violet-600">
                  Client Portal
                </Link>
              </li>
              <li>
                <Link href="/client/orders" className="transition hover:text-violet-600">
                  Order Tracking
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: For Freelancers */}
          <div>
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-900">
              For Freelancers
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
              <li>
                <Link href="/register?role=freelancer" className="transition hover:text-violet-600">
                  Become a Seller
                </Link>
              </li>
              <li>
                <Link href="/freelancer/dashboard" className="transition hover:text-violet-600">
                  Freelancer Hub
                </Link>
              </li>
              <li>
                <Link href="/freelancer/earnings" className="transition hover:text-violet-600">
                  Earnings & Escrow
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-slate-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} GigMarket Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/explore" className="hover:text-violet-600 transition">
              Marketplace
            </Link>
            <Link href="/" className="hover:text-violet-600 transition">
              Platform Overview
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
