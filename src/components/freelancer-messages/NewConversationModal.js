"use client";

import { useState } from "react";
import {
  FileText,
  Paperclip,
  Send,
  Sparkles,
  User,
  X,
  Zap,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function NewConversationModal({
  isOpen,
  onClose,
  onStartConversation,
}) {
  const { showToast } = useToast();
  const [selectedClient, setSelectedClient] = useState("John Doe");
  const [selectedGig, setSelectedGig] = useState("saas");
  const [messageText, setMessageText] = useState("");
  const [customOffer, setCustomOffer] = useState(false);
  const [offerPrice, setOfferPrice] = useState("250");
  const [deliveryDays, setDeliveryDays] = useState("3");

  if (!isOpen) return null;

  const mockClients = [
    { name: "John Doe", title: "Northstar Labs Inc.", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80" },
    { name: "Sarah Chen", title: "Apex Dynamics", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80" },
    { name: "Michael Torres", title: "VentureCraft Labs", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80" },
    { name: "Alex Rivera", title: "OmniCloud Systems", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80" },
  ];

  const mockGigs = [
    { id: "saas", title: "Full-stack SaaS web application with Next.js and Tailwind" },
    { id: "api", title: "High-throughput REST API with Express & MongoDB" },
    { id: "mobile", title: "Mobile App with React Native and Expo Router" },
    { id: "cloud", title: "Enterprise AWS, Docker and Kubernetes DevOps deployment" },
  ];

  function handleSubmit(e) {
    e.preventDefault();
    if (!messageText.trim()) {
      showToast("Please write a message before sending", "error");
      return;
    }

    onStartConversation({
      clientName: selectedClient,
      gigId: selectedGig,
      text: messageText,
      customOffer: customOffer ? { price: offerPrice, days: deliveryDays } : null,
    });

    setMessageText("");
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-base font-bold text-slate-900 font-headline">
              Start New Conversation
            </h3>
            <p className="text-xs text-slate-500">
              Message an existing client or attach a custom project proposal.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Client select */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Client</label>
            <select
              value={selectedClient}
              onChange={(e) => setSelectedClient(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 cursor-pointer"
            >
              {mockClients.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name} ({c.title})
                </option>
              ))}
            </select>
          </div>

          {/* Related Gig select */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Related Gig / Service</label>
            <select
              value={selectedGig}
              onChange={(e) => setSelectedGig(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 cursor-pointer"
            >
              {mockGigs.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title}
                </option>
              ))}
            </select>
          </div>

          {/* Custom Offer Toggle */}
          <div className="p-3.5 rounded-2xl bg-violet-50/70 border border-violet-100 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-violet-600" />
                <span className="text-xs font-bold text-violet-950">
                  Include Custom Milestone Offer?
                </span>
              </div>
              <input
                type="checkbox"
                checked={customOffer}
                onChange={(e) => setCustomOffer(e.target.checked)}
                className="w-4 h-4 text-violet-600 rounded border-slate-300 focus:ring-violet-500 cursor-pointer"
              />
            </div>

            {customOffer && (
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-violet-100">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    Price ($ USD)
                  </label>
                  <input
                    type="number"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold focus:outline-none focus:border-violet-600"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 block mb-1">
                    Delivery Time
                  </label>
                  <input
                    type="text"
                    value={`${deliveryDays} days`}
                    onChange={(e) => setDeliveryDays(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold focus:outline-none focus:border-violet-600"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Initial Message */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Initial Message</label>
            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Hi there! Following up regarding our project milestones..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 bg-white focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 leading-relaxed resize-none"
            />
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
