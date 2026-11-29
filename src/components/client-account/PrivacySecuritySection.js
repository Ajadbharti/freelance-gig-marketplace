"use client";

import { useState } from "react";
import { CheckCircle2, Globe, Laptop, LogOut, ShieldCheck, Smartphone } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function PrivacySecuritySection() {
  const { showToast } = useToast();
  const [sessions, setSessions] = useState([
    {
      id: "sess-1",
      device: "macOS Chrome 124.0",
      location: "San Francisco, CA, USA",
      ip: "192.0.2.45",
      current: true,
      icon: Laptop,
      lastActive: "Active Now",
    },
    {
      id: "sess-2",
      device: "iPhone 15 Pro · iOS Safari",
      location: "San Francisco, CA, USA",
      ip: "198.51.100.12",
      current: false,
      icon: Smartphone,
      lastActive: "3 hours ago",
    },
  ]);

  function handleLogOutAllDevices() {
    setSessions((prev) => prev.filter((s) => s.current));
    showToast("Logged out of 1 remote session. Only this current device remains active.", "success");
  }

  return (
    <section id="section-security" className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-violet-600" />
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Privacy &amp; Security
          </h3>
        </div>
        <p className="font-sans text-xs text-slate-500 mt-0.5">
          Review active login sessions, verified credentials, and account audit logs.
        </p>
      </div>

      {/* Security Credentials Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email Verification */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
              Email Security
            </span>
            <p className="font-sans text-xs font-bold text-slate-900">
              john.doe@northstarlabs.io
            </p>
            <p className="text-[11px] text-slate-400">Primary contact &amp; billing notices</p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Verified</span>
          </span>
        </div>

        {/* 2FA Status */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
              Two-Factor Authentication
            </span>
            <p className="font-sans text-xs font-bold text-slate-900">
              Authenticator App (TOTP)
            </p>
            <p className="text-[11px] text-slate-400">High-assurance withdrawal protection</p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 bg-violet-50 px-2.5 py-1 rounded-full border border-violet-200">
            <ShieldCheck className="w-3.5 h-3.5 text-violet-600" />
            <span>Enabled</span>
          </span>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-headline text-sm font-bold text-slate-900">
              Active Sessions ({sessions.length})
            </h4>
            <p className="font-sans text-xs text-slate-500">
              Devices currently signed into your GigMarket client account.
            </p>
          </div>

          {sessions.length > 1 && (
            <button
              type="button"
              onClick={handleLogOutAllDevices}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-600" />
              <span>Log Out Remote Devices</span>
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {sessions.map((sess) => {
            const IconComponent = sess.icon;

            return (
              <div
                key={sess.id}
                className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 bg-white text-xs"
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-sans font-bold text-slate-900 truncate">
                        {sess.device}
                      </p>
                      {sess.current && (
                        <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.2">
                          This Device
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {sess.location} · <span className="font-mono">{sess.ip}</span>
                    </p>
                  </div>
                </div>

                <span className="font-mono text-[11px] text-slate-500 font-medium shrink-0">
                  {sess.lastActive}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Last Login Audit Timestamp */}
      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500 flex items-center justify-between">
        <span>Last account sign-in audit: <strong>Today at 10:24 AM UTC</strong></span>
        <span className="font-mono text-[11px] text-slate-400">IP: 192.0.2.45</span>
      </div>

    </section>
  );
}
