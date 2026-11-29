"use client";

import { useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  RotateCcw,
  Star,
  ExternalLink,
  Eye,
  FileCheck,
  Sparkles,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Save,
  Send,
} from "lucide-react";
import { DEFAULT_PACKAGE_FEATURES } from "./createGigData";

export default function Step5Publish({
  data,
  onSaveDraft,
  onOpenPreview,
  onSubmitForApproval,
  isSavingDraft = false,
  isSubmitting = false,
}) {
  const [activeFaq, setActiveFaq] = useState(null);

  const activePackages = Object.entries(data.packages).filter(
    ([_, pkg]) => pkg.enabled
  );

  return (
    <div className="space-y-8">
      {/* 1. Informational Note Banner (Strict Requirement) */}
      <div className="rounded-3xl border border-violet-200 bg-gradient-to-r from-violet-50 via-indigo-50/50 to-white p-5 sm:p-6 shadow-xs flex items-start gap-4">
        <div className="h-10 w-10 rounded-2xl bg-violet-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-violet-500/20">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h3 className="font-headline text-sm sm:text-base font-bold text-slate-900">
            Marketplace Review &amp; Approval Process
          </h3>
          <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
            Your gig will be reviewed by an admin before it becomes publicly available. Verification typically takes 12 to 24 hours to ensure high quality and platform integrity.
          </p>
        </div>
      </div>

      {/* 2. Complete Gig Live Preview Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-8">
        {/* Preview Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
              Marketplace Preview
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200">
                {data.category}
              </span>
              <span className="text-slate-300">/</span>
              <span className="text-xs font-medium text-slate-600">
                {data.subcategory}
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-medium text-slate-500">
                {data.serviceType}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPreview}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer shadow-2xs self-start sm:self-auto"
          >
            <Eye className="w-3.5 h-3.5 text-violet-600" />
            <span>Open Fullscreen Preview</span>
          </button>
        </div>

        {/* Title */}
        <h1 className="font-headline text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
          {data.title}
        </h1>

        {/* Media Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Main Cover */}
          <div className="md:col-span-8 aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
            <img
              src={data.gallery.coverImage}
              alt="Gig Cover Preview"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Secondary images */}
          <div className="md:col-span-4 flex md:flex-col gap-4">
            {(data.gallery.additionalImages || []).slice(0, 2).map((img, i) => (
              <div
                key={i}
                className="flex-1 aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200"
              >
                <img
                  src={img}
                  alt={`Secondary ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Short Tagline */}
        <p className="text-xs sm:text-sm text-slate-600 italic bg-slate-50 p-4 rounded-2xl border border-slate-100">
          &ldquo;{data.shortDescription}&rdquo;
        </p>

        {/* 3 Packages Comparison Grid */}
        <div className="space-y-4">
          <h3 className="font-headline text-base font-bold text-slate-900">
            Pricing Packages ({activePackages.length})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activePackages.map(([key, pkg]) => (
              <div
                key={key}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-sans">
                      {key}
                    </span>
                    <span className="font-headline text-xl font-extrabold text-violet-950">
                      ${pkg.price}
                    </span>
                  </div>

                  <h4 className="font-headline text-sm font-bold text-slate-900">
                    {pkg.name}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Delivery</span>
                    </span>
                    <span className="font-semibold text-slate-900">
                      {pkg.deliveryTime}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600">
                    <span className="flex items-center gap-1">
                      <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                      <span>Revisions</span>
                    </span>
                    <span className="font-semibold text-slate-900">
                      {pkg.revisions}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables Checklist */}
        <div className="space-y-3 pt-2">
          <h3 className="font-headline text-base font-bold text-slate-900">
            Included Deliverables
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {data.includedDeliverables.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Preview Accordion */}
        {data.faqs.length > 0 && (
          <div className="space-y-3 pt-2">
            <h3 className="font-headline text-base font-bold text-slate-900">
              Questions &amp; Answers
            </h3>
            <div className="space-y-2">
              {data.faqs.map((faq) => {
                const isExpanded = activeFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl border border-slate-200 overflow-hidden"
                  >
                    <div
                      onClick={() => setActiveFaq(isExpanded ? null : faq.id)}
                      className="p-3.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition"
                    >
                      <span className="text-xs font-semibold text-slate-900">
                        {faq.question}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </div>
                    {isExpanded && (
                      <div className="p-3.5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. Action Buttons Bar (Save Draft, Preview, Submit) */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Save Draft */}
        <button
          type="button"
          onClick={onSaveDraft}
          disabled={isSavingDraft}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition cursor-pointer shadow-2xs disabled:opacity-50"
        >
          <Save className="w-4 h-4 text-slate-500" />
          <span>{isSavingDraft ? "Saving Draft..." : "Save as Draft"}</span>
        </button>

        {/* Right: Preview & Submit for Approval */}
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={onOpenPreview}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-violet-200 bg-violet-50/80 hover:bg-violet-100 text-xs sm:text-sm font-semibold text-violet-700 transition cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>Preview Gig</span>
          </button>

          <button
            type="button"
            onClick={onSubmitForApproval}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-violet-500/20 active:scale-[0.99] transition cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? "Submitting..." : "Submit for Approval"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
