"use client";

import { useState } from "react";
import {
  Archive,
  CheckCheck,
  Clock,
  Filter,
  MessageSquare,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

export default function ConversationsList({
  conversations = [],
  selectedId,
  onSelectConversation,
  onOpenNewChat,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [tabFilter, setTabFilter] = useState("all"); // 'all' | 'unread' | 'archived'

  // Filter conversations
  const filteredConversations = conversations.filter((conv) => {
    // 1. Tab Filter
    if (tabFilter === "unread" && (!conv.unreadCount || conv.unreadCount <= 0)) {
      return false;
    }
    if (tabFilter === "archived" && !conv.archived) {
      return false;
    }
    if (tabFilter === "all" && conv.archived) {
      return false; // Don't show archived in 'all' tab
    }

    // 2. Search match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = conv.client?.name?.toLowerCase().includes(q);
      const matchCompany = conv.client?.company?.toLowerCase().includes(q);
      const matchGig = conv.relatedGig?.title?.toLowerCase().includes(q);
      const matchOrder = conv.relatedOrder?.id?.toLowerCase().includes(q);
      const matchLastMsg = conv.lastMessage?.text?.toLowerCase().includes(q);

      if (!matchName && !matchCompany && !matchGig && !matchOrder && !matchLastMsg) {
        return false;
      }
    }

    return true;
  });

  const countAll = conversations.filter((c) => !c.archived).length;
  const countUnread = conversations.filter((c) => !c.archived && c.unreadCount > 0).length;
  const countArchived = conversations.filter((c) => c.archived).length;

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/90 rounded-2xl lg:rounded-r-none overflow-hidden shadow-xs">
      {/* Header bar with New Message CTA */}
      <div className="p-4 border-b border-slate-100 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 font-headline tracking-tight">
              Inbox
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
              {countAll}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenNewChat}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs hover:shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Chat</span>
          </button>
        </div>

        {/* Search input */}
        <div className="relative flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-3 focus-within:ring-violet-500/10 transition-all">
          <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search clients, gigs, orders..."
            className="w-full bg-transparent px-2.5 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mr-3 text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              ✕
            </button>
          )}
        </div>

        {/* Tabs: All / Unread / Archived */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-xl">
          <button
            type="button"
            onClick={() => setTabFilter("all")}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition cursor-pointer text-center ${
              tabFilter === "all"
                ? "bg-white text-slate-900 shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All ({countAll})
          </button>

          <button
            type="button"
            onClick={() => setTabFilter("unread")}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition cursor-pointer text-center flex items-center justify-center gap-1 ${
              tabFilter === "unread"
                ? "bg-white text-violet-700 shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span>Unread</span>
            {countUnread > 0 && (
              <span className="w-4 h-4 rounded-full bg-violet-600 text-white text-[10px] leading-4 flex items-center justify-center font-bold">
                {countUnread}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setTabFilter("archived")}
            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition cursor-pointer text-center ${
              tabFilter === "archived"
                ? "bg-white text-slate-900 shadow-2xs font-bold"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Archived ({countArchived})
          </button>
        </div>
      </div>

      {/* Conversations Scrollable List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
        {filteredConversations.length === 0 ? (
          <div className="p-8 text-center text-slate-400 flex flex-col items-center justify-center h-48 space-y-2">
            <MessageSquare className="w-8 h-8 text-slate-300 stroke-[1.5]" />
            <p className="text-xs font-medium text-slate-500">No conversations found</p>
            <p className="text-[11px] text-slate-400 max-w-[200px]">
              {searchQuery
                ? "Try searching for a different keyword or name"
                : tabFilter === "unread"
                ? "You have caught up with all messages!"
                : "No archived chats yet"}
            </p>
          </div>
        ) : (
          filteredConversations.map((conv) => {
            const isSelected = conv.id === selectedId;
            const hasUnread = conv.unreadCount > 0;
            const isFreelancerLast = conv.lastMessage?.sender === "freelancer";

            return (
              <div
                key={conv.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectConversation(conv.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectConversation(conv.id);
                  }
                }}
                className={`p-3.5 sm:p-4 text-left transition-all cursor-pointer relative flex items-start gap-3 border-l-4 ${
                  isSelected
                    ? "bg-violet-50/70 border-violet-600"
                    : hasUnread
                    ? "bg-slate-50/50 hover:bg-slate-100/70 border-violet-400/80"
                    : "hover:bg-slate-50 border-transparent"
                }`}
              >
                {/* Avatar with Online/Offline indicator */}
                <div className="relative shrink-0">
                  <img
                    src={conv.client.avatar}
                    alt={conv.client.name}
                    className="w-11 h-11 rounded-2xl object-cover ring-2 ring-white shadow-2xs"
                  />
                  {conv.client.online ? (
                    <span
                      title="Online now"
                      className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-2xs"
                    />
                  ) : (
                    <span
                      title={`Last seen ${conv.client.lastSeen || "recently"}`}
                      className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-slate-300 border-2 border-white"
                    />
                  )}
                </div>

                {/* Conversation Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3
                      className={`text-sm truncate font-medium ${
                        hasUnread || isSelected
                          ? "text-slate-950 font-bold"
                          : "text-slate-800"
                      }`}
                    >
                      {conv.client.name}
                    </h3>
                    <span className="text-[11px] text-slate-400 font-medium shrink-0 ml-1">
                      {conv.lastMessage?.timestamp}
                    </span>
                  </div>

                  {/* Order / Gig context tag */}
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 font-mono">
                      {conv.relatedOrder?.id}
                    </span>
                    <span className="text-[11px] text-slate-500 truncate max-w-[170px]">
                      {conv.relatedGig?.title}
                    </span>
                  </div>

                  {/* Message preview snippet */}
                  <p
                    className={`text-xs line-clamp-1 leading-relaxed ${
                      hasUnread
                        ? "text-slate-900 font-semibold"
                        : "text-slate-500"
                    }`}
                  >
                    {isFreelancerLast && (
                      <span className="text-violet-600 font-medium mr-1">You:</span>
                    )}
                    {conv.lastMessage?.text}
                  </p>
                </div>

                {/* Unread badge & archive badge */}
                <div className="shrink-0 flex flex-col items-end justify-between self-stretch">
                  {hasUnread && (
                    <span className="px-2 py-0.5 rounded-full bg-violet-600 text-white text-[11px] font-bold shadow-2xs">
                      {conv.unreadCount}
                    </span>
                  )}
                  {conv.archived && (
                    <span className="p-1 text-slate-400 hover:text-slate-600 rounded" title="Archived">
                      <Archive className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
