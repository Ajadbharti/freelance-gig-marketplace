"use client";

import { useState } from "react";
import { Send, Paperclip, Smile, ShieldCheck, CheckCheck } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function OrderConversation({
  messages = [],
  onSendMessage,
  freelancerAvatar = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80",
}) {
  const { showToast } = useToast();
  const [inputText, setInputText] = useState("");

  function handleSend(e) {
    e?.preventDefault();
    if (!inputText.trim()) return;

    onSendMessage({
      id: `m-${Date.now()}`,
      sender: "freelancer",
      name: "Alex Morgan",
      avatar: freelancerAvatar,
      time: "Just now",
      text: inputText.trim(),
    });
    setInputText("");
    showToast("Message sent to client!", "info");
  }

  function handleAttach() {
    showToast("File attachment dialog simulated. Ready to attach code or mocks.", "info");
  }

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-headline text-base font-bold text-slate-900">
            Order Conversation
          </h3>
          <p className="font-sans text-xs text-slate-500">
            Messages exchanged regarding milestone specifications and deliverables.
          </p>
        </div>

        <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full font-bold">
          End-to-End Escrow Logged
        </span>
      </div>

      {/* Message Stream */}
      <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
        {messages.map((msg) => {
          const isFreelancer = msg.sender === "freelancer";

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                isFreelancer ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <img
                src={msg.avatar}
                alt={msg.name}
                className="h-8 w-8 rounded-full object-cover shrink-0 border border-slate-200 mt-1"
              />

              <div
                className={`max-w-md space-y-1 ${
                  isFreelancer ? "items-end text-right" : "items-start text-left"
                }`}
              >
                <div
                  className={`flex items-center gap-2 text-[11px] ${
                    isFreelancer ? "justify-end" : "justify-start"
                  }`}
                >
                  <span className="font-bold text-slate-800">{msg.name}</span>
                  <span className="text-slate-400 font-mono">{msg.time}</span>
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isFreelancer
                      ? "bg-violet-600 text-white rounded-tr-none text-left"
                      : "bg-slate-100 text-slate-800 rounded-tl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Message Input Box */}
      <form
        onSubmit={handleSend}
        className="pt-3 border-t border-slate-100 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={handleAttach}
          className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition cursor-pointer shrink-0"
          title="Attach document or screenshot"
        >
          <Paperclip className="w-4 h-4" />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Send a status update or ask a question..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-500/10 transition"
        />

        <button
          type="submit"
          className="p-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white transition cursor-pointer shrink-0 shadow-xs"
          title="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
