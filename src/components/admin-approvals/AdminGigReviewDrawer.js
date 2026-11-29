"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  CheckSquare,
  Clock,
  ExternalLink,
  MessageSquare,
  RotateCcw,
  Shield,
  Square,
  Star,
  Tag,
  ThumbsDown,
  ThumbsUp,
  User,
  X,
  XCircle,
} from "lucide-react";
import { QUALITY_CHECKLIST_TEMPLATE } from "./adminApprovalsData";

export default function AdminGigReviewDrawer({
  submission,
  onClose,
  onApprove,
  onReject,
  onRequestChanges,
  onViewFreelancer,
}) {
  const [activeTab, setActiveTab] = useState("checklist"); // 'checklist' | 'packages' | 'overview'
  const [checklist, setChecklist] = useState(QUALITY_CHECKLIST_TEMPLATE);

  if (!submission) return null;

  const allChecked = checklist.every((item) => item.checked);
  const checkedCount = checklist.filter((item) => item.checked).length;

  function toggleCheckItem(id) {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  }

  function handleToggleAll() {
    const nextState = !allChecked;
    setChecklist((prev) => prev.map((item) => ({ ...item, checked: nextState })));
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Large Side Panel Drawer */}
      <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-white shadow-2xl border-l border-slate-200 flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="h-16 px-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md border border-violet-200/60">
              {submission.id}
            </span>
            <span className="text-xs font-bold text-slate-500">Moderator Review Dossier</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Cover Image & Header */}
          <div className="space-y-3">
            <div className="relative w-full h-52 rounded-2xl overflow-hidden bg-slate-900 ring-1 ring-slate-200 shadow-xs">
              <img
                src={submission.coverImage}
                alt={submission.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex gap-1.5">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold shadow-sm ${
                    submission.status === "Approved"
                      ? "bg-emerald-600 text-white"
                      : submission.status === "Rejected"
                      ? "bg-rose-600 text-white"
                      : "bg-amber-500 text-white"
                  }`}
                >
                  {submission.status}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-md bg-violet-50 text-violet-700 font-bold">
                  {submission.category}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-500 font-medium">{submission.subcategory}</span>
              </div>

              <h3 className="font-headline font-black text-slate-900 text-base sm:text-lg leading-snug">
                {submission.title}
              </h3>

              <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-1">
                <span>Submitted: {submission.submittedDate}</span>
                <span>•</span>
                <span className="font-bold text-slate-800">
                  Starting at ${submission.startingPrice}
                </span>
              </div>
            </div>
          </div>

          {/* Freelancer Profile Snippet */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={submission.freelancer.avatar}
                alt={submission.freelancer.name}
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-white"
              />
              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                  {submission.freelancer.name}
                </h4>
                <p className="text-xs text-violet-700 font-semibold">
                  {submission.freelancer.title}
                </p>
                <p className="text-[11px] text-slate-500">
                  {submission.freelancer.level} • {submission.freelancer.location}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onViewFreelancer(submission.freelancer)}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs transition shadow-2xs cursor-pointer flex items-center gap-1"
            >
              <User className="w-3.5 h-3.5 text-violet-600" />
              <span>Dossier</span>
            </button>
          </div>

          {/* Review Audit Stamp if already reviewed */}
          {submission.reviewer && (
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs space-y-1">
              <div className="flex items-center justify-between font-bold text-emerald-900">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Reviewed by {submission.reviewer}
                </span>
                <span className="text-[11px] text-emerald-700 font-normal">
                  {submission.reviewedDate}
                </span>
              </div>
              {submission.reviewFeedback && (
                <p className="text-emerald-800 italic pt-1 border-t border-emerald-200/60">
                  &ldquo;{submission.reviewFeedback}&rdquo;
                </p>
              )}
            </div>
          )}

          {/* Navigation Tabs inside Drawer */}
          <div className="flex border-b border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab("checklist")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "checklist"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Quality Checklist ({checkedCount}/7)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("packages")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer ${
                activeTab === "packages"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Packages & Pricing
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`pb-2.5 px-3 border-b-2 transition cursor-pointer ${
                activeTab === "overview"
                  ? "border-violet-600 text-violet-700 font-bold"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              Description & Tags
            </button>
          </div>

          {/* TAB 1: QUALITY CHECKLIST */}
          {activeTab === "checklist" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-violet-50/60 border border-violet-100">
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">
                    Marketplace Quality Standard Verification
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Verify compliance before publishing this service to the marketplace.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="px-2.5 py-1 rounded-lg bg-white border border-violet-200 text-violet-700 text-xs font-bold hover:bg-violet-50 transition cursor-pointer shrink-0"
                >
                  {allChecked ? "Uncheck All" : "Check All"}
                </button>
              </div>

              {/* Checklist Items */}
              <div className="space-y-2">
                {checklist.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheckItem(item.id)}
                    className={`w-full p-3.5 rounded-xl border flex items-center justify-between text-left transition cursor-pointer ${
                      item.checked
                        ? "bg-emerald-50/60 border-emerald-200 text-slate-900"
                        : "bg-white border-slate-200/90 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="text-xs font-semibold leading-relaxed">
                      {item.label}
                    </span>
                    <div className="shrink-0 ml-3">
                      {item.checked ? (
                        <div className="w-5 h-5 rounded-md bg-emerald-600 text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-md border-2 border-slate-300 bg-white" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: PACKAGES & PRICING */}
          {activeTab === "packages" && (
            <div className="space-y-4">
              {["basic", "standard", "premium"].map((pkgKey) => {
                const pkg = submission.packages[pkgKey];
                if (!pkg) return null;

                const isStandard = pkgKey === "standard";

                return (
                  <div
                    key={pkgKey}
                    className={`p-4 rounded-2xl border transition ${
                      isStandard
                        ? "border-violet-300 bg-violet-50/20 shadow-xs"
                        : "border-slate-200/90 bg-white"
                    } space-y-3`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-violet-700 bg-violet-100/70 px-2 py-0.5 rounded">
                          {pkgKey} Tier
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm mt-1">{pkg.name}</h4>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-black text-slate-900">${pkg.price}</span>
                        <p className="text-[10px] text-slate-400">USD</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/80 p-2.5 rounded-xl border border-slate-100">
                      {pkg.description}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-slate-600 font-semibold pt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {pkg.deliveryDays} Days Delivery
                      </span>
                      <span className="flex items-center gap-1">
                        <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                        {pkg.revisions} Revisions
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-700">Included Features:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                        {pkg.features.map((feat, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: DESCRIPTION & TAGS */}
          {activeTab === "overview" && (
            <div className="space-y-5">
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Full Description
                </h4>
                <div className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/80 whitespace-pre-line">
                  {submission.description}
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Search Tags
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {submission.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-100 text-xs font-semibold flex items-center gap-1"
                    >
                      <Tag className="w-3 h-3 text-violet-500" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Action Bar */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/90 shrink-0 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onApprove(submission)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Approve Gig</span>
          </button>

          <button
            type="button"
            onClick={() => onRequestChanges(submission)}
            className="py-2.5 px-3.5 rounded-xl border border-blue-200 hover:bg-blue-50 text-blue-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-blue-600" />
            <span>Request Changes</span>
          </button>

          <button
            type="button"
            onClick={() => onReject(submission)}
            className="py-2.5 px-3.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            <span>Reject</span>
          </button>
        </div>
      </aside>
    </>
  );
}
