"use client";

import { MessageSquare, Sparkles, UserPlus } from "lucide-react";

export default function MessagesEmptyState({ onOpenNewChat }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white rounded-2xl lg:rounded-none text-center shadow-xs">
      <div className="w-16 h-16 rounded-3xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 mb-4 shadow-2xs">
        <MessageSquare className="w-8 h-8 stroke-[1.75]" />
      </div>

      <h3 className="text-lg font-bold text-slate-900 font-headline mb-1">
        Select a conversation
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 max-w-sm mb-6 leading-relaxed">
        Choose a client thread from the list on the left to review messages, exchange project deliverables, or start a new chat.
      </p>

      <button
        type="button"
        onClick={onOpenNewChat}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs hover:shadow-sm transition cursor-pointer"
      >
        <UserPlus className="w-4 h-4" />
        <span>Start New Conversation</span>
      </button>
    </div>
  );
}
