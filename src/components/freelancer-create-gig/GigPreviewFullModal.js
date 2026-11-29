"use client";

import { X, Clock, RotateCcw, CheckCircle2, ShieldCheck, Tag } from "lucide-react";

export default function GigPreviewFullModal({ isOpen, onClose, data }) {
  if (!isOpen || !data) return null;

  const activePackages = Object.entries(data.packages).filter(
    ([_, pkg]) => pkg.enabled
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200">
              Live Preview
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {data.category} · {data.subcategory}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
          {/* Cover Image */}
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
            <img
              src={data.gallery.coverImage}
              alt={data.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Title & Tags */}
          <div className="space-y-3">
            <h1 className="font-headline text-xl sm:text-2xl font-bold text-slate-900">
              {data.title}
            </h1>

            <div className="flex flex-wrap items-center gap-1.5">
              {data.searchTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700"
                >
                  <Tag className="w-3 h-3 text-slate-400" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
              About This Service
            </h4>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {data.detailedDescription}
            </div>
          </div>

          {/* Deliverables */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
              What is Included
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.includedDeliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Packages */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
              Available Packages
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activePackages.map(([key, pkg]) => (
                <div
                  key={key}
                  className="p-4 rounded-2xl border border-slate-200 bg-white space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-slate-500 font-sans">
                      {key}
                    </span>
                    <span className="font-headline text-lg font-extrabold text-violet-950">
                      ${pkg.price}
                    </span>
                  </div>
                  <p className="font-semibold text-xs text-slate-900">
                    {pkg.name}
                  </p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {pkg.description}
                  </p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
                    <span>{pkg.deliveryTime}</span>
                    <span>{pkg.revisions}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
