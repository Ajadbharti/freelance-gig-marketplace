"use client";

import { MessageSquare, Send, X } from "lucide-react";

export default function AdminOrderConversationModal({
  isOpen,
  order,
  onClose,
}) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                  Order Discussion Thread
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  #{order.id} • {order.client.name} & {order.freelancer.name}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Conversation Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
            {order.conversation && order.conversation.length > 0 ? (
              order.conversation.map((msg, idx) => {
                const isClient = msg.sender === "client";
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 max-w-md ${
                      isClient ? "" : "ml-auto flex-row-reverse"
                    }`}
                  >
                    <img
                      src={msg.avatar}
                      alt={msg.name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0 mt-0.5"
                    />
                    <div>
                      <div
                        className={`flex items-center gap-2 mb-1 text-[11px] text-slate-500 ${
                          isClient ? "" : "justify-end"
                        }`}
                      >
                        <span className="font-bold text-slate-800">
                          {msg.name}
                        </span>
                        <span>•</span>
                        <span>{msg.time}</span>
                      </div>
                      <div
                        className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          isClient
                            ? "bg-white border border-slate-200/90 text-slate-800 rounded-tl-xs shadow-2xs"
                            : "bg-violet-600 text-white rounded-tr-xs shadow-xs"
                        }`}
                      >
                        {msg.message}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 text-slate-400 text-xs italic">
                No chat messages logged for this order.
              </div>
            )}
          </div>

          {/* Read-Only Admin Notification Footer */}
          <div className="p-4 border-t border-slate-100 bg-slate-50 text-center text-[11px] text-slate-500 shrink-0">
            Admin View: Live message logs between client and freelancer for dispute and quality audit purposes.
          </div>
        </div>
      </div>
    </div>
  );
}
