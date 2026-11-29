"use client";

import { Check, Clock, DollarSign, Layers, RotateCcw, ShieldCheck, Sparkles, ToggleLeft, ToggleRight } from "lucide-react";
import {
  DELIVERY_TIME_OPTIONS,
  REVISION_OPTIONS,
  DEFAULT_PACKAGE_FEATURES,
} from "./createGigData";

export default function Step2Pricing({
  packages,
  onChange,
  errors = {},
}) {
  function handlePackageFieldChange(pkgKey, field, value) {
    onChange({
      ...packages,
      [pkgKey]: {
        ...packages[pkgKey],
        [field]: value,
      },
    });
  }

  function handleToggleFeature(pkgKey, featureId) {
    const currentFeatures = packages[pkgKey].features || [];
    const exists = currentFeatures.includes(featureId);

    const updatedFeatures = exists
      ? currentFeatures.filter((id) => id !== featureId)
      : [...currentFeatures, featureId];

    handlePackageFieldChange(pkgKey, "features", updatedFeatures);
  }

  function handleTogglePackage(pkgKey) {
    if (pkgKey === "basic") return; // Basic is mandatory
    handlePackageFieldChange(pkgKey, "enabled", !packages[pkgKey].enabled);
  }

  const packageKeys = [
    { key: "basic", label: "Basic Package", badge: "Starter", defaultBadge: "Mandatory tier" },
    { key: "standard", label: "Standard Package", badge: "Most Popular", highlight: true },
    { key: "premium", label: "Premium Package", badge: "Enterprise" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-lg sm:text-xl font-bold text-slate-900">
            Pricing &amp; Service Packages
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1">
            Offer up to three tiered packages tailored to clients with different project scales and budgets.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 shrink-0 self-start sm:self-auto">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Guaranteed Milestone Escrow</span>
        </div>
      </div>

      {/* 3 Packages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {packageKeys.map(({ key, label, badge, highlight, defaultBadge }) => {
          const pkg = packages[key];
          const isEnabled = pkg.enabled;

          return (
            <div
              key={key}
              className={`rounded-3xl border transition-all duration-200 flex flex-col justify-between overflow-hidden ${
                !isEnabled
                  ? "border-slate-200 bg-slate-50/70 opacity-75"
                  : highlight
                  ? "border-violet-300 bg-white shadow-xl shadow-violet-500/5 ring-2 ring-violet-500/20"
                  : "border-slate-200/90 bg-white shadow-xs hover:border-slate-300"
              }`}
            >
              {/* Package Top Header */}
              <div className="p-5 sm:p-6 pb-4 border-b border-slate-100 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-headline text-base font-bold text-slate-900">
                      {label}
                    </span>
                    {highlight && isEnabled && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-violet-600 text-white font-mono">
                        POPULAR
                      </span>
                    )}
                  </div>

                  {/* Enable / Disable toggle */}
                  {key !== "basic" ? (
                    <button
                      type="button"
                      onClick={() => handleTogglePackage(key)}
                      className="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer text-slate-500 hover:text-slate-800"
                    >
                      <span>{isEnabled ? "Enabled" : "Disabled"}</span>
                      {isEnabled ? (
                        <ToggleRight className="w-6 h-6 text-violet-600" />
                      ) : (
                        <ToggleLeft className="w-6 h-6 text-slate-300" />
                      )}
                    </button>
                  ) : (
                    <span className="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                      Required
                    </span>
                  )}
                </div>

                {isEnabled ? (
                  /* Package Name Input */
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
                      Package Name
                    </label>
                    <input
                      type="text"
                      value={pkg.name}
                      onChange={(e) =>
                        handlePackageFieldChange(key, "name", e.target.value)
                      }
                      placeholder="e.g. Starter MVP"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-500/10"
                    />
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    This tier is currently disabled. Clients will only see active packages.
                  </p>
                )}
              </div>

              {/* Package Body (Visible if enabled) */}
              {isEnabled && (
                <div className="p-5 sm:p-6 space-y-4 text-xs sm:text-sm">
                  {/* Description */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={pkg.description}
                      onChange={(e) =>
                        handlePackageFieldChange(key, "description", e.target.value)
                      }
                      placeholder="Summarize the deliverables included in this package..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-500/10"
                    />
                  </div>

                  {/* Delivery Time & Revisions */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Delivery</span>
                      </label>
                      <select
                        value={pkg.deliveryTime}
                        onChange={(e) =>
                          handlePackageFieldChange(key, "deliveryTime", e.target.value)
                        }
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-violet-600 cursor-pointer"
                      >
                        {DELIVERY_TIME_OPTIONS.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans flex items-center gap-1">
                        <RotateCcw className="w-3 h-3" />
                        <span>Revisions</span>
                      </label>
                      <select
                        value={pkg.revisions}
                        onChange={(e) =>
                          handlePackageFieldChange(key, "revisions", e.target.value)
                        }
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-violet-600 cursor-pointer"
                      >
                        {REVISION_OPTIONS.map((rev) => (
                          <option key={rev} value={rev}>
                            {rev}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Features Checklist */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
                      Included Features
                    </label>

                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {DEFAULT_PACKAGE_FEATURES.map((feature) => {
                        const isChecked = (pkg.features || []).includes(feature.id);

                        return (
                          <label
                            key={feature.id}
                            className={`flex items-start gap-2.5 p-2 rounded-xl border transition cursor-pointer select-none ${
                              isChecked
                                ? "border-violet-200 bg-violet-50/50 text-slate-900"
                                : "border-slate-100 hover:bg-slate-50 text-slate-500"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleFeature(key, feature.id)}
                              className="mt-0.5 rounded text-violet-600 focus:ring-violet-500"
                            />
                            <span className="text-xs leading-tight font-medium">
                              {feature.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Package Price */}
                  <div className="pt-3 border-t border-slate-100 space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
                      Price (USD)
                    </label>
                    <div className="relative">
                      <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="number"
                        min="5"
                        step="5"
                        value={pkg.price}
                        onChange={(e) =>
                          handlePackageFieldChange(
                            key,
                            "price",
                            Number(e.target.value) || 0
                          )
                        }
                        className="w-full pl-8 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm font-headline font-extrabold text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-500/10"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
