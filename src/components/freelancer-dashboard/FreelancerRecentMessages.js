"use client";

import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";

export default function FreelancerRecentMessages({ messages = [] }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-violet-600" />
          <h3 className="font-headline text-sm sm:text-base font-bold text-slate-900">
            Recent Messages
          </h3>
        </div>

        <Link
          href="/messages"
          className="text-xs font-semibold text-violet-700 hover:underline"
        >
          View Inbox
        </Link>
      </div>

      {/* Messages List */}
      <div className="divide-y divide-slate-100 space-y-1">
        {messages.map((msg) => (
          <div key={msg.id} className="py-3 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="relative shrink-0">
                <img
                  src={msg.avatar}
                  alt={msg.clientName}
                  className="h-10 w-10 rounded-2xl object-cover border border-slate-200"
                />
                {msg.unread && (
                  <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-violet-600 ring-2 ring-white animate-pulse" />
                )}
              </div>

              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-sans text-xs font-bold text-slate-900 truncate">
                    {msg.clientName}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">
                    · {msg.clientCompany}
                  </span>
                </div>

                <p className="font-sans text-xs text-slate-600 line-clamp-1 leading-snug">
                  {msg.lastMessage}
                </p>

                <span className="text-[10px] text-slate-400 font-mono block">
                  {msg.timestamp}
                </span>
              </div>
            </div>

            <Link
              href="/messages"
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shrink-0 transition"
            >
              Open Chat
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
