"use client";

import { useState } from "react";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import ConversationsList from "./ConversationsList";
import ChatWindow from "./ChatWindow";
import ClientOrderDetailsPane from "./ClientOrderDetailsPane";
import MessagesEmptyState from "./MessagesEmptyState";
import NewConversationModal from "./NewConversationModal";
import { INITIAL_CONVERSATIONS } from "./messagesData";
import { useToast } from "@/components/ui/ToastProvider";
import {
  Clock,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

export default function FreelancerMessagesView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Conversations state
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [selectedId, setSelectedId] = useState("conv-1");

  // Mobile View state: 'list' | 'chat'
  const [mobileView, setMobileView] = useState("chat");

  // Right column details pane visibility
  const [detailsOpen, setDetailsOpen] = useState(true);

  // New Conversation Modal state
  const [newChatModalOpen, setNewChatModalOpen] = useState(false);

  // Currently selected conversation
  const selectedConversation = conversations.find((c) => c.id === selectedId) || null;

  // Total unread count
  const totalUnread = conversations.reduce(
    (acc, c) => acc + (c.archived ? 0 : c.unreadCount || 0),
    0
  );

  // Select a conversation & mark read
  function handleSelectConversation(id) {
    setSelectedId(id);
    setMobileView("chat");

    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c))
    );
  }

  // Send a new message
  function handleSendMessage(convId, newMsg) {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === convId) {
          return {
            ...c,
            lastMessage: {
              text: newMsg.text,
              timestamp: "Just now",
              sender: "freelancer",
            },
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );

    showToast("Message sent to client", "success");
  }

  // Toggle archive status
  function handleToggleArchive(convId) {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === convId) {
          const nextState = !c.archived;
          showToast(nextState ? "Conversation archived" : "Conversation unarchived", "info");
          return { ...c, archived: nextState };
        }
        return c;
      })
    );
  }

  // Mark conversation unread
  function handleMarkUnread(convId) {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === convId) {
          showToast("Marked conversation as unread", "info");
          return { ...c, unreadCount: Math.max(1, (c.unreadCount || 0) + 1) };
        }
        return c;
      })
    );
  }

  // Start new conversation from modal
  function handleStartNewConversation({ clientName, gigId, text, customOffer }) {
    const newId = `conv-${Date.now()}`;
    const newConv = {
      id: newId,
      client: {
        name: clientName,
        title: "Client Partner",
        company: `${clientName} Co.`,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
        location: "United States",
        online: true,
        rating: 5.0,
        totalOrders: 1,
        memberSince: "2024",
      },
      relatedGig: {
        id: gigId,
        title: "Custom Full-Stack Development Service",
        cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80",
        package: customOffer ? `Custom Offer ($${customOffer.price})` : "Standard Package ($280)",
        amount: customOffer ? Number(customOffer.price) : 280,
      },
      relatedOrder: {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        status: "New Request",
        deadline: "Dec 05, 2026",
        daysLeft: 7,
        escrowStatus: "Pending Client Escrow",
      },
      unreadCount: 0,
      archived: false,
      lastMessage: {
        text,
        timestamp: "Just now",
        sender: "freelancer",
      },
      sharedFiles: [],
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: "freelancer",
          text,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          dateSeparator: "Today",
          status: "delivered",
        },
      ],
    };

    setConversations((prev) => [newConv, ...prev]);
    setSelectedId(newId);
    setMobileView("chat");
    showToast("New conversation initiated!", "success");
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: messages) */}
      <FreelancerDashboardSidebar
        activeNav="messages"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Messages Workspace Container */}
        <div className="flex-1 p-3 sm:p-5 lg:p-6 flex flex-col min-h-0 max-w-7xl mx-auto w-full">
          {/* 2. Page Header & Stats */}
          <div className="mb-3 shrink-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-headline tracking-tight">
                  Messages
                </h1>
                {totalUnread > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-600 text-white text-xs font-bold shadow-2xs">
                    {totalUnread} new
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Communicate with clients and keep every project moving.
              </p>
            </div>

            {/* Quick response stats pill */}
            <div className="hidden sm:flex items-center gap-3 bg-white border border-slate-200/80 px-3.5 py-2 rounded-2xl shadow-2xs text-xs">
              <div className="flex items-center gap-1.5 text-slate-600">
                <Clock className="w-3.5 h-3.5 text-violet-600" />
                <span>Avg response: <strong className="text-slate-900 font-semibold">12 mins</strong></span>
              </div>
              <span className="text-slate-200">•</span>
              <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>100% Response Rate</span>
              </div>
            </div>
          </div>

          {/* 3. Three-Column Messaging Workspace */}
          <div className="flex-1 min-h-0 rounded-3xl border border-slate-200/90 bg-white shadow-xs overflow-hidden flex relative">
            {/* Left Column – Conversations List */}
            <div
              className={`w-full lg:w-80 xl:w-88 shrink-0 h-full ${
                mobileView === "list" ? "block" : "hidden lg:block"
              }`}
            >
              <ConversationsList
                conversations={conversations}
                selectedId={selectedId}
                onSelectConversation={handleSelectConversation}
                onOpenNewChat={() => setNewChatModalOpen(true)}
              />
            </div>

            {/* Middle Column – Chat Window OR Empty State */}
            <div
              className={`flex-1 h-full min-w-0 ${
                mobileView === "chat" ? "flex flex-col" : "hidden lg:flex lg:flex-col"
              }`}
            >
              {selectedConversation ? (
                <ChatWindow
                  conversation={selectedConversation}
                  onSendMessage={handleSendMessage}
                  onBackToList={() => setMobileView("list")}
                  onToggleDetails={() => setDetailsOpen((prev) => !prev)}
                  detailsOpen={detailsOpen}
                  onToggleArchive={handleToggleArchive}
                  onMarkUnread={handleMarkUnread}
                />
              ) : (
                <MessagesEmptyState onOpenNewChat={() => setNewChatModalOpen(true)} />
              )}
            </div>

            {/* Right Column – Client and Order Details (Desktop) */}
            {selectedConversation && detailsOpen && (
              <div className="hidden xl:block w-80 shrink-0 h-full">
                <ClientOrderDetailsPane
                  conversation={selectedConversation}
                  onClose={() => setDetailsOpen(false)}
                  onOpenOfferModal={() => setNewChatModalOpen(true)}
                />
              </div>
            )}

            {/* Slide-over Details Drawer for Mobile/Tablet */}
            {selectedConversation && detailsOpen && (
              <div className="xl:hidden fixed inset-y-0 right-0 z-50 w-80 max-w-full bg-white shadow-2xl animate-in slide-in-from-right duration-200">
                <ClientOrderDetailsPane
                  conversation={selectedConversation}
                  onClose={() => setDetailsOpen(false)}
                  onOpenOfferModal={() => setNewChatModalOpen(true)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New Conversation Modal */}
      <NewConversationModal
        isOpen={newChatModalOpen}
        onClose={() => setNewChatModalOpen(false)}
        onStartConversation={handleStartNewConversation}
      />
    </div>
  );
}
