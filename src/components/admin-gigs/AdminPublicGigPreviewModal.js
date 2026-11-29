"use client";

import { Check, Clock, ExternalLink, Package, RotateCcw, Star, X } from "lucide-react";

export default function AdminPublicGigPreviewModal({
  isOpen,
  onClose,
  gig,
}) {
  if (!isOpen || !gig) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 animate-in zoom-in-95 duration-200 my-8 max-h-[90vh] flex flex-col">
        {/* Header Banner */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold text-violet-400 bg-white/10 px-2 py-0.5 rounded">
              PUBLIC CATALOG PREVIEW
            </span>
            <span className="text-xs text-slate-300">
              Live marketplace layout for clients
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-xl hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-4 h-4 text-slate-400 hover:text-white" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Top Title & Seller Header */}
          <div className="space-y-2 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md">
                {gig.category}
              </span>
              <span className="text-slate-400">›</span>
              <span className="text-slate-600">{gig.subcategory}</span>
            </div>

            <h2 className="font-headline font-black text-slate-900 text-xl sm:text-2xl leading-tight">
              {gig.title}
            </h2>

            <div className="flex items-center gap-3 pt-1 text-xs text-slate-600 flex-wrap">
              <div className="flex items-center gap-2">
                <img
                  src={gig.freelancer.avatar}
                  alt={gig.freelancer.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span className="font-bold text-slate-900">{gig.freelancer.name}</span>
                <span className="text-[10px] bg-slate-100 px-1.5 py-0.2 rounded font-semibold text-slate-600">
                  {gig.freelancer.level}
                </span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{gig.averageRating.toFixed(2)}</span>
                <span className="text-slate-400 font-normal">({gig.totalReviews} reviews)</span>
              </div>
              <span>•</span>
              <span>{gig.totalOrders} orders in queue</span>
            </div>
          </div>

          {/* Media Cover */}
          <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden bg-slate-900 ring-1 ring-slate-200">
            <img
              src={gig.coverImage}
              alt={gig.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Description & Packages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                About this service
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-2xl border border-slate-100">
                {gig.description}
              </p>

              <div className="space-y-2 pt-2">
                <h5 className="font-bold text-slate-800 text-xs">Search Keywords:</h5>
                <div className="flex flex-wrap gap-1.5">
                  {gig.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Packages Column */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Compare Packages
              </h4>

              {["basic", "standard", "premium"].map((pkgKey) => {
                const pkg = gig.packages[pkgKey];
                if (!pkg) return null;

                return (
                  <div
                    key={pkgKey}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-violet-300 transition space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase text-violet-700 bg-violet-50 px-2 py-0.5 rounded">
                        {pkgKey}
                      </span>
                      <span className="font-black text-slate-900 text-base">
                        ${pkg.price}
                      </span>
                    </div>

                    <h6 className="font-bold text-slate-900 text-xs">{pkg.name}</h6>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{pkg.description}</p>

                    <div className="flex items-center justify-between text-[11px] text-slate-600 font-semibold pt-1 border-t border-slate-100">
                      <span>{pkg.deliveryDays}d delivery</span>
                      <span>{pkg.revisions === 99 ? "Unlimited" : pkg.revisions} revs</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
