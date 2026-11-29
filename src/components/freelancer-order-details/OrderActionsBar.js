"use client";

import {
  Check,
  X,
  Send,
  RotateCcw,
  TrendingUp,
  MessageSquare,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export default function OrderActionsBar({
  status,
  onAcceptOrder,
  onRejectOrder,
  onScrollToDelivery,
  onScrollToRevision,
  onScrollToProgress,
  onScrollToConversation,
  onChangeStatus,
}) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
      {/* Left: Quick Status Preview Selector for testing */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans shrink-0">
          Simulate Status:
        </span>
        <select
          value={status}
          onChange={(e) => onChangeStatus(e.target.value)}
          className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 hover:bg-white focus:outline-none focus:border-violet-600 transition cursor-pointer"
        >
          <option value="In Progress">In Progress (Active)</option>
          <option value="New Request">New Request (Incoming)</option>
          <option value="Revision Requested">Revision Requested</option>
          <option value="Delivered">Work Delivered</option>
          <option value="Completed">Order Completed</option>
        </select>
      </div>

      {/* Right: Contextual Status-Specific Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 justify-end">
        {/* If New Request */}
        {status === "New Request" && (
          <>
            <button
              type="button"
              onClick={onRejectOrder}
              className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition cursor-pointer"
            >
              Reject Request
            </button>
            <button
              type="button"
              onClick={onAcceptOrder}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Accept Order</span>
            </button>
          </>
        )}

        {/* If In Progress */}
        {status === "In Progress" && (
          <>
            <button
              type="button"
              onClick={onScrollToProgress}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
            >
              <TrendingUp className="w-3.5 h-3.5 text-violet-600" />
              <span>Mark Progress</span>
            </button>

            <button
              type="button"
              onClick={onScrollToConversation}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
              <span>Contact Client</span>
            </button>

            <button
              type="button"
              onClick={onScrollToDelivery}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-md shadow-violet-500/20 active:scale-[0.99] transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Deliver Work</span>
            </button>
          </>
        )}

        {/* If Revision Requested */}
        {status === "Revision Requested" && (
          <>
            <button
              type="button"
              onClick={onScrollToConversation}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Message Client</span>
            </button>

            <button
              type="button"
              onClick={onScrollToRevision}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Submit Revision</span>
            </button>
          </>
        )}

        {/* If Delivered */}
        {status === "Delivered" && (
          <>
            <span className="text-xs text-blue-700 font-semibold bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200">
              Under Client Review (3 days left)
            </span>
            <button
              type="button"
              onClick={onScrollToConversation}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Message Client</span>
            </button>
          </>
        )}

        {/* If Completed */}
        {status === "Completed" && (
          <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1">
            <Check className="w-3.5 h-3.5" />
            <span>Order Completed · Escrow Disbursed</span>
          </span>
        )}
      </div>
    </div>
  );
}
