"use client";

import { useState } from "react";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Code,
  Quote,
  Plus,
  Trash2,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function Step3Description({
  data,
  onChange,
  errors = {},
}) {
  // Deliverable builder state
  const [newDeliverable, setNewDeliverable] = useState("");

  // FAQ builder state
  const [newFaqQuestion, setNewFaqQuestion] = useState("");
  const [newFaqAnswer, setNewFaqAnswer] = useState("");
  const [showFaqForm, setShowFaqForm] = useState(false);
  const [expandedFaqId, setExpandedFaqId] = useState(null);

  // Requirement builder state
  const [newReqQuestion, setNewReqQuestion] = useState("");
  const [newReqType, setNewReqType] = useState("Free Text");
  const [newReqRequired, setNewReqRequired] = useState(true);
  const [showReqForm, setShowReqForm] = useState(false);

  // Deliverables handlers
  function handleAddDeliverable() {
    if (!newDeliverable.trim()) return;
    onChange({
      includedDeliverables: [...data.includedDeliverables, newDeliverable.trim()],
    });
    setNewDeliverable("");
  }

  function handleRemoveDeliverable(index) {
    onChange({
      includedDeliverables: data.includedDeliverables.filter((_, i) => i !== index),
    });
  }

  // FAQ handlers
  function handleAddFaq() {
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    const newFaq = {
      id: `faq-${Date.now()}`,
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
    };
    onChange({
      faqs: [...data.faqs, newFaq],
    });
    setNewFaqQuestion("");
    setNewFaqAnswer("");
    setShowFaqForm(false);
  }

  function handleRemoveFaq(id) {
    onChange({
      faqs: data.faqs.filter((f) => f.id !== id),
    });
  }

  // Client requirements handlers
  function handleAddRequirement() {
    if (!newReqQuestion.trim()) return;
    const newReq = {
      id: `req-${Date.now()}`,
      question: newReqQuestion.trim(),
      type: newReqType,
      required: newReqRequired,
    };
    onChange({
      clientRequirements: [...data.clientRequirements, newReq],
    });
    setNewReqQuestion("");
    setNewReqType("Free Text");
    setNewReqRequired(true);
    setShowReqForm(false);
  }

  function handleRemoveRequirement(id) {
    onChange({
      clientRequirements: data.clientRequirements.filter((r) => r.id !== id),
    });
  }

  const descMax = 2000;

  return (
    <div className="space-y-8">
      {/* 1. Detailed Description Editor */}
      <div className="space-y-3">
        <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-lg sm:text-xl font-bold text-slate-900">
              Detailed Gig Description
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-500 mt-0.5">
              Describe your service in detail: your expertise, technical stack, process, and why clients should choose you.
            </p>
          </div>

          <span
            className={`text-xs font-mono font-medium ${
              data.detailedDescription.length > descMax
                ? "text-rose-600 font-bold"
                : "text-slate-400"
            }`}
          >
            {data.detailedDescription.length} / {descMax} chars
          </span>
        </div>

        {/* Rich Text Toolbar Mock */}
        <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition">
          <div className="flex flex-wrap items-center gap-1 p-2 bg-slate-50 border-b border-slate-200 text-slate-600">
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-slate-200 hover:text-slate-900 transition cursor-pointer"
              title="Bold"
            >
              <Bold className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-slate-200 hover:text-slate-900 transition cursor-pointer"
              title="Italic"
            >
              <Italic className="w-4 h-4" />
            </button>
            <div className="h-4 w-px bg-slate-200 mx-1" />
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-slate-200 hover:text-slate-900 transition cursor-pointer"
              title="Bullet List"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-slate-200 hover:text-slate-900 transition cursor-pointer"
              title="Numbered List"
            >
              <ListOrdered className="w-4 h-4" />
            </button>
            <div className="h-4 w-px bg-slate-200 mx-1" />
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-slate-200 hover:text-slate-900 transition cursor-pointer"
              title="Code Block"
            >
              <Code className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-slate-200 hover:text-slate-900 transition cursor-pointer"
              title="Quote"
            >
              <Quote className="w-4 h-4" />
            </button>
          </div>

          <textarea
            rows={8}
            maxLength={descMax}
            value={data.detailedDescription}
            onChange={(e) => onChange({ detailedDescription: e.target.value })}
            placeholder="Introduce yourself and outline exactly what clients will receive..."
            className="w-full p-4 text-xs sm:text-sm text-slate-900 leading-relaxed placeholder:text-slate-400 focus:outline-none resize-y"
          />
        </div>

        {errors.detailedDescription && (
          <p className="text-xs text-rose-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.detailedDescription}</span>
          </p>
        )}
      </div>

      {/* 2. What is Included in the Service */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div>
          <h3 className="font-headline text-base font-bold text-slate-900">
            What is Included in the Service
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Key itemized deliverables that clients can expect upon completion.
          </p>
        </div>

        {/* Existing Deliverables */}
        <div className="space-y-2">
          {data.includedDeliverables.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium text-slate-800 truncate">{item}</span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveDeliverable(index)}
                className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer shrink-0"
                title="Remove item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Deliverable Input */}
        <div className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={newDeliverable}
            onChange={(e) => setNewDeliverable(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddDeliverable();
              }
            }}
            placeholder="e.g. Complete source code repository with MIT license..."
            className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-violet-600"
          />
          <button
            type="button"
            onClick={handleAddDeliverable}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* 3. Frequently Asked Questions (FAQ) */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-base font-bold text-slate-900">
              Frequently Asked Questions ({data.faqs.length})
            </h3>
            <p className="font-sans text-xs text-slate-500 mt-0.5">
              Address common buyer questions to build trust and reduce pre-order messages.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFaqForm(!showFaqForm)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-violet-700 transition cursor-pointer shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showFaqForm ? "Cancel" : "Add FAQ"}</span>
          </button>
        </div>

        {/* Add FAQ Form */}
        {showFaqForm && (
          <div className="p-4 rounded-2xl border border-violet-200 bg-violet-50/40 space-y-3 animate-in fade-in duration-150">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-800 font-sans block">
                Question
              </label>
              <input
                type="text"
                value={newFaqQuestion}
                onChange={(e) => setNewFaqQuestion(e.target.value)}
                placeholder="e.g. Do you provide ongoing maintenance after launch?"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-800 font-sans block">
                Answer
              </label>
              <textarea
                rows={3}
                value={newFaqAnswer}
                onChange={(e) => setNewFaqAnswer(e.target.value)}
                placeholder="Provide a clear, helpful response..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowFaqForm(false)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddFaq}
                className="px-4 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs"
              >
                Save FAQ
              </button>
            </div>
          </div>
        )}

        {/* Existing FAQ List */}
        <div className="space-y-2">
          {data.faqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;

            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs"
              >
                <div
                  onClick={() =>
                    setExpandedFaqId(isExpanded ? null : faq.id)
                  }
                  className="p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition"
                >
                  <span className="font-semibold text-xs sm:text-sm text-slate-900">
                    {faq.question}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFaq(faq.id);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Delete FAQ"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-4 pt-1 border-t border-slate-100 text-xs text-slate-600 leading-relaxed bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Client Requirements Builder */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-base font-bold text-slate-900">
              Client Requirements / Order Questions
            </h3>
            <p className="font-sans text-xs text-slate-500 mt-0.5">
              Tell clients what information, files, or credentials they need to provide once they place an order.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowReqForm(!showReqForm)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-violet-700 transition cursor-pointer shadow-2xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showReqForm ? "Cancel" : "Add Question"}</span>
          </button>
        </div>

        {/* Add Requirement Form */}
        {showReqForm && (
          <div className="p-4 rounded-2xl border border-violet-200 bg-violet-50/40 space-y-3 animate-in fade-in duration-150">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-800 font-sans block">
                Requirement Prompt / Question
              </label>
              <input
                type="text"
                value={newReqQuestion}
                onChange={(e) => setNewReqQuestion(e.target.value)}
                placeholder="e.g. Please provide your Figma link or brand style guide."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-800 font-sans block">
                  Response Format
                </label>
                <select
                  value={newReqType}
                  onChange={(e) => setNewReqType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-violet-600"
                >
                  <option value="Free Text">Free Text</option>
                  <option value="File Upload">File Upload</option>
                  <option value="Multiple Choice">Multiple Choice</option>
                </select>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 pt-5">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={newReqRequired}
                    onChange={(e) => setNewReqRequired(e.target.checked)}
                    className="rounded text-violet-600 focus:ring-violet-500"
                  />
                  <span>Mandatory response</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowReqForm(false)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddRequirement}
                className="px-4 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs"
              >
                Save Requirement
              </button>
            </div>
          </div>
        )}

        {/* Existing Requirements */}
        <div className="space-y-2">
          {data.clientRequirements.map((req, idx) => (
            <div
              key={req.id}
              className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 bg-white flex items-start justify-between gap-3 shadow-2xs"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md">
                    #{idx + 1} · {req.type}
                  </span>
                  {req.required && (
                    <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
                      Required
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                  {req.question}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleRemoveRequirement(req.id)}
                className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer shrink-0"
                title="Remove Question"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
