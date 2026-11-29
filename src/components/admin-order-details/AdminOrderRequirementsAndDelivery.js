"use client";

import { useState } from "react";
import {
  Download,
  FileCheck,
  FileText,
  MessageSquare,
  Package,
  RotateCcw,
  Sparkles,
  Tag,
  User,
} from "lucide-react";

export default function AdminOrderRequirementsAndDelivery({
  order,
  onOpenConversationModal,
}) {
  const [activeTab, setActiveTab] = useState("requirements"); // 'requirements' | 'delivery' | 'revisions' | 'conversation'

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-200/90 px-5 pt-3 bg-slate-50/70 overflow-x-auto scrollbar-none">
        {[
          { id: "requirements", label: "Client Requirements & Files" },
          { id: "delivery", label: "Freelancer Delivery & Files" },
          { id: "revisions", label: `Revision Requests (${order.revisions?.count || 0})` },
          { id: "conversation", label: "Order Conversation Thread" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`py-3 px-3.5 text-xs font-bold transition-all border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? "border-violet-600 text-violet-700 bg-white rounded-t-xl"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      <div className="p-5 sm:p-6">
        {/* TAB 1: REQUIREMENTS */}
        {activeTab === "requirements" && (
          <div className="space-y-5 animate-in fade-in duration-150">
            {/* Requirements Text Box */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Client Project Scope & Brief
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  Submitted on {order.dates.orderDate}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {order.requirements.brief}
              </p>
            </div>

            {/* Uploaded Reference Files */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Uploaded Reference Files ({order.requirements.attachments?.length || 0})
              </h4>

              {order.requirements.attachments && order.requirements.attachments.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {order.requirements.attachments.map((file, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:border-violet-200 transition group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-700 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">
                            {file.name}
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {file.size}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => alert(`Downloading reference file: ${file.name}`)}
                        className="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-violet-50 text-slate-600 hover:text-violet-700 text-xs font-semibold transition cursor-pointer flex items-center gap-1 border border-slate-200 group-hover:border-violet-200"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-slate-200 text-center text-slate-400 text-xs italic">
                  No reference files were attached to this order brief.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: DELIVERY */}
        {activeTab === "delivery" && (
          <div className="space-y-5 animate-in fade-in duration-150">
            {order.delivery?.deliveredAt ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
                      <Package className="w-4 h-4 text-indigo-600" />
                      Freelancer Delivery Submission Message
                    </span>
                    <span className="text-[10px] text-indigo-700 font-semibold font-mono">
                      {order.delivery.deliveredAt}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 bg-white p-3.5 rounded-xl border border-indigo-100 leading-relaxed">
                    "{order.delivery.message}"
                  </p>
                </div>

                {/* Delivered Output Files */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Delivered Production Files ({order.delivery.files?.length || 0})
                  </h4>

                  <div className="space-y-2">
                    {order.delivery.files?.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                            <FileCheck className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {file.name}
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono">
                              Size: {file.size}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => alert(`Downloading deliverables: ${file.name}`)}
                          className="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Deliverable</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-2">
                <Package className="w-10 h-10 text-slate-400 mx-auto" />
                <h4 className="font-bold text-sm text-slate-800">
                  Deliverables Not Yet Submitted
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  The freelancer is currently working on this project. Target delivery target is{" "}
                  <strong>{order.dates.deliveryDate}</strong>.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: REVISIONS */}
        {activeTab === "revisions" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            {order.revisions?.count > 0 ? (
              <div className="space-y-3">
                {order.revisions.history.map((rev, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-purple-900">
                      <span className="flex items-center gap-1.5">
                        <RotateCcw className="w-3.5 h-3.5 text-purple-600" />
                        Client Revision Request #{idx + 1}
                      </span>
                      <span className="text-[10px] text-purple-700 font-mono">
                        {rev.requestedAt}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 bg-white p-3 rounded-lg border border-purple-100">
                      {rev.reason}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-2">
                <RotateCcw className="w-10 h-10 text-slate-400 mx-auto" />
                <h4 className="font-bold text-sm text-slate-800">
                  No Revision Requests
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                  This order has not received any revision requests from the client.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CONVERSATION PREVIEW */}
        {activeTab === "conversation" && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Client & Freelancer Discussion Thread
              </span>
              <button
                type="button"
                onClick={onOpenConversationModal}
                className="text-xs font-bold text-violet-700 hover:text-violet-900 cursor-pointer"
              >
                Expand Live Chat View →
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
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
                        className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div
                          className={`flex items-center gap-1.5 mb-1 text-[10px] text-slate-400 ${
                            isClient ? "" : "justify-end"
                          }`}
                        >
                          <span className="font-bold text-slate-700">{msg.name}</span>
                          <span>•</span>
                          <span>{msg.time}</span>
                        </div>
                        <div
                          className={`p-3 rounded-xl text-xs ${
                            isClient
                              ? "bg-white border border-slate-200 text-slate-800"
                              : "bg-violet-600 text-white"
                          }`}
                        >
                          {msg.message}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-6 text-slate-400 text-xs italic">
                  No conversation logs available for this order.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
