"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Archive,
  ArchiveRestore,
  ArrowLeft,
  Check,
  CheckCheck,
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  FileCode,
  FileText,
  Image as ImageIcon,
  Info,
  MoreVertical,
  Paperclip,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function ChatWindow({
  conversation,
  onSendMessage,
  onBackToList,
  onToggleDetails,
  detailsOpen,
  onToggleArchive,
  onMarkUnread,
}) {
  const { showToast } = useToast();
  const [inputText, setInputText] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showActionsDropdown, setShowActionsDropdown] = useState(false);
  const [pendingAttachment, setPendingAttachment] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const quickEmojis = ["👍", "🚀", "🎉", "✨", "🙌", "❤️", "😊", "🔥", "🤝", "💯"];

  const quickReplies = [
    "Here is the latest preview deployment link for you to test.",
    "Order requirements received! I am getting right to work on this.",
    "Milestone deliverables have been submitted for your review.",
    "Could you provide your feedback or revisions whenever you get a moment?",
  ];

  const client = conversation?.client;
  const gig = conversation?.relatedGig;
  const order = conversation?.relatedOrder;

  // Auto-scroll when messages update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [conversation?.messages]);

  function handleSend(e) {
    if (e) e.preventDefault();
    if (!inputText.trim() && !pendingAttachment) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: "freelancer",
      text: inputText.trim() || (pendingAttachment ? `Shared file: ${pendingAttachment.name}` : ""),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      dateSeparator: "Today",
      status: "delivered",
      attachment: pendingAttachment
        ? {
            name: pendingAttachment.name,
            size: pendingAttachment.size,
            type: pendingAttachment.type,
          }
        : undefined,
    };

    onSendMessage(conversation.id, newMsg);
    setInputText("");
    setPendingAttachment(null);
    setShowEmojiPicker(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleFileSelected(e) {
    const file = e.target.files?.[0];
    if (file) {
      const ext = file.name.split(".").pop()?.toUpperCase() || "FILE";
      const sizeStr = file.size > 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.round(file.size / 1024)} KB`;

      setPendingAttachment({
        name: file.name,
        size: sizeStr,
        type: ext,
      });
      showToast(`Attached ${file.name}`, "info");
    }
  }

  function handleDownloadAttachment(filename) {
    showToast(`Downloading ${filename}...`, "success");
  }

  function getFileIcon(type) {
    const t = (type || "").toLowerCase();
    if (["png", "jpg", "jpeg", "webp", "gif"].includes(t)) {
      return <ImageIcon className="w-5 h-5 text-indigo-500" />;
    }
    if (["zip", "rar", "tar", "gz", "ipa"].includes(t)) {
      return <FileArchive className="w-5 h-5 text-amber-500" />;
    }
    if (["js", "ts", "jsx", "tsx", "py", "json", "yaml", "html", "css"].includes(t)) {
      return <FileCode className="w-5 h-5 text-violet-500" />;
    }
    return <FileText className="w-5 h-5 text-rose-500" />;
  }

  if (!conversation) {
    return null;
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl lg:rounded-none overflow-hidden relative shadow-xs">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelected}
        className="hidden"
      />

      {/* 1. Chat Header */}
      <div className="h-20 px-4 sm:px-6 flex items-center justify-between border-b border-slate-100 bg-white z-10">
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile Back to List Button */}
          <button
            type="button"
            onClick={onBackToList}
            className="lg:hidden p-2 -ml-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            title="Back to conversations"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Client Avatar with Online Status */}
          <div className="relative shrink-0">
            <img
              src={client?.avatar}
              alt={client?.name}
              className="w-11 h-11 rounded-2xl object-cover ring-2 ring-slate-100 shadow-2xs"
            />
            {client?.online ? (
              <span
                title="Online now"
                className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-2xs"
              />
            ) : (
              <span
                title={`Last seen ${client?.lastSeen || "recently"}`}
                className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-slate-300 border-2 border-white"
              />
            )}
          </div>

          {/* Client Name & Context */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate font-headline">
                {client?.name}
              </h2>
              {client?.online ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              ) : (
                <span className="text-[11px] text-slate-400">
                  Seen {client?.lastSeen || "recently"}
                </span>
              )}
            </div>

            {/* Related Order pill */}
            <div className="flex items-center gap-2 mt-0.5">
              <Link
                href={`/dashboard/freelancer/orders`}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-700 bg-violet-50 hover:bg-violet-100/80 px-2 py-0.5 rounded-md border border-violet-200/60 transition"
              >
                <span>Order #{order?.id}</span>
                <span className="text-slate-400">•</span>
                <span className="font-normal text-slate-600 truncate max-w-[150px]">
                  {order?.status}
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Toggle Details Panel Button */}
          <button
            type="button"
            onClick={onToggleDetails}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border ${
              detailsOpen
                ? "bg-violet-50 border-violet-200 text-violet-700"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
            title="Toggle client and order details"
          >
            <Info className="w-4 h-4" />
            <span className="hidden sm:inline">
              {detailsOpen ? "Hide Details" : "Project Details"}
            </span>
          </button>

          {/* More options dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowActionsDropdown(!showActionsDropdown)}
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition cursor-pointer"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {showActionsDropdown && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setShowActionsDropdown(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-30 py-1 text-xs divide-y divide-slate-100">
                  <div className="py-1">
                    <button
                      type="button"
                      onClick={() => {
                        onToggleArchive(conversation.id);
                        setShowActionsDropdown(false);
                      }}
                      className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer font-medium"
                    >
                      {conversation.archived ? (
                        <>
                          <ArchiveRestore className="w-3.5 h-3.5 text-slate-500" />
                          <span>Unarchive Chat</span>
                        </>
                      ) : (
                        <>
                          <Archive className="w-3.5 h-3.5 text-slate-500" />
                          <span>Archive Chat</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onMarkUnread(conversation.id);
                        setShowActionsDropdown(false);
                      }}
                      className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer font-medium"
                    >
                      <Check className="w-3.5 h-3.5 text-slate-500" />
                      <span>Mark as Unread</span>
                    </button>
                  </div>
                  <div className="py-1">
                    <Link
                      href={`/dashboard/freelancer/orders`}
                      className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer font-medium"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                      <span>Go to Order Details</span>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 2. Messages Thread Container */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
        {/* Safety & Escrow Notice */}
        <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl flex items-start gap-2.5 text-amber-900 text-xs">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-semibold text-amber-950">GigMarket Secure Escrow Active</p>
            <p className="text-amber-800/90 text-[11px] leading-relaxed">
              Always communicate, exchange deliverables, and manage contracts within GigMarket to protect your earnings under Freelancer Payment Protection.
            </p>
          </div>
        </div>

        {conversation.messages.map((msg, index) => {
          const isFreelancer = msg.sender === "freelancer";

          return (
            <div key={msg.id || index} className="space-y-3">
              {/* Optional Date Separator */}
              {msg.dateSeparator && (
                <div className="flex items-center justify-center my-3">
                  <span className="px-3 py-1 rounded-full bg-slate-200/80 text-slate-600 text-[11px] font-semibold tracking-wide shadow-2xs">
                    {msg.dateSeparator}
                  </span>
                </div>
              )}

              {/* Message Bubble Row */}
              <div
                className={`flex items-end gap-2.5 ${
                  isFreelancer ? "justify-end" : "justify-start"
                }`}
              >
                {/* Client Avatar (for client messages) */}
                {!isFreelancer && (
                  <img
                    src={client?.avatar}
                    alt={client?.name}
                    className="w-8 h-8 rounded-xl object-cover ring-2 ring-white shrink-0 mb-1"
                  />
                )}

                {/* Bubble Container */}
                <div
                  className={`max-w-[85%] sm:max-w-[70%] space-y-1.5 ${
                    isFreelancer ? "items-end text-right" : "items-start text-left"
                  }`}
                >
                  <div
                    className={`px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-2xs ${
                      isFreelancer
                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-br-xs font-normal"
                        : "bg-white text-slate-900 border border-slate-200/90 rounded-bl-xs"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {/* File Attachment inside bubble if present */}
                    {msg.attachment && (
                      <div
                        className={`mt-2.5 p-2.5 rounded-xl border flex items-center justify-between gap-3 text-left ${
                          isFreelancer
                            ? "bg-white/10 border-white/20 text-white"
                            : "bg-slate-50 border-slate-200 text-slate-900"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`p-2 rounded-lg ${
                              isFreelancer ? "bg-white/15" : "bg-white border border-slate-200"
                            }`}
                          >
                            {getFileIcon(msg.attachment.type)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate max-w-[170px] sm:max-w-[240px]">
                              {msg.attachment.name}
                            </p>
                            <span
                              className={`text-[10px] ${
                                isFreelancer ? "text-violet-100" : "text-slate-400"
                              }`}
                            >
                              {msg.attachment.size} • {msg.attachment.type}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDownloadAttachment(msg.attachment.name)}
                          className={`p-1.5 rounded-lg transition shrink-0 cursor-pointer ${
                            isFreelancer
                              ? "hover:bg-white/20 text-white"
                              : "hover:bg-slate-200 text-slate-600"
                          }`}
                          title="Download attachment"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Timestamp and delivery status indicator */}
                  <div
                    className={`flex items-center gap-1.5 px-1 text-[11px] text-slate-400 ${
                      isFreelancer ? "justify-end" : "justify-start"
                    }`}
                  >
                    <span>{msg.timestamp}</span>
                    {isFreelancer && (
                      <span className="flex items-center text-violet-600" title={msg.status}>
                        {msg.status === "read" ? (
                          <CheckCheck className="w-3.5 h-3.5 text-violet-600" />
                        ) : (
                          <Check className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* 3. Input & Attachment Bar */}
      <div className="p-3 sm:p-4 bg-white border-t border-slate-200/90 space-y-2">
        {/* Quick reply templates */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-violet-500" />
            Quick:
          </span>
          {quickReplies.map((reply, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setInputText(reply)}
              className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-violet-50 hover:text-violet-700 text-slate-600 text-xs font-medium border border-slate-200/60 transition cursor-pointer"
            >
              {reply.length > 32 ? reply.substring(0, 32) + "..." : reply}
            </button>
          ))}
        </div>

        {/* Pending attachment preview */}
        {pendingAttachment && (
          <div className="p-2 px-3 rounded-xl bg-violet-50 border border-violet-200 flex items-center justify-between gap-2 text-xs text-violet-900">
            <div className="flex items-center gap-2 truncate">
              {getFileIcon(pendingAttachment.type)}
              <span className="font-semibold truncate">{pendingAttachment.name}</span>
              <span className="text-violet-600 text-[11px]">({pendingAttachment.size})</span>
            </div>
            <button
              type="button"
              onClick={() => setPendingAttachment(null)}
              className="text-slate-400 hover:text-rose-600 p-1 rounded"
              title="Remove attachment"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Emoji Bar Popover */}
        {showEmojiPicker && (
          <div className="p-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-1 flex-wrap">
            {quickEmojis.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  setInputText((prev) => prev + emoji);
                  setShowEmojiPicker(false);
                }}
                className="w-8 h-8 rounded-lg hover:bg-white hover:shadow-2xs text-base flex items-center justify-center transition cursor-pointer"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        {/* Input box row */}
        <div className="flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-1.5 focus-within:bg-white focus-within:border-violet-600 focus-within:ring-3 focus-within:ring-violet-500/10 transition-all">
          {/* Paperclip file attach button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 text-slate-400 hover:text-violet-600 rounded-xl hover:bg-violet-50 transition cursor-pointer"
            title="Attach deliverable, screenshot, or contract file"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          {/* Emoji toggle */}
          <button
            type="button"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className={`p-2.5 rounded-xl transition cursor-pointer ${
              showEmojiPicker
                ? "text-violet-600 bg-violet-50"
                : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            }`}
            title="Add emoji"
          >
            <Smile className="w-4 h-4" />
          </button>

          {/* Text Area */}
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message to client... (Press Enter to send)"
            rows={1}
            className="flex-1 bg-transparent py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none resize-none max-h-32 leading-relaxed"
          />

          {/* Send Button */}
          <button
            type="button"
            onClick={handleSend}
            disabled={!inputText.trim() && !pendingAttachment}
            className={`p-2.5 sm:px-4 sm:py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
              inputText.trim() || pendingAttachment
                ? "bg-violet-600 hover:bg-violet-700 text-white shadow-violet-500/20"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
            title="Send message"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
