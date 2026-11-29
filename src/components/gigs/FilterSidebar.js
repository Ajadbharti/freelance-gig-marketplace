"use client";

import { SlidersHorizontal, RotateCcw } from "lucide-react";

export const SERVICE_TYPE_CATEGORIES = [
  { slug: "all", label: "All Services" },
  { slug: "web-development", label: "Web Development" },
  { slug: "graphics-design", label: "Graphics & Design" },
  { slug: "writing-translation", label: "Writing & Translation" },
  { slug: "digital-marketing", label: "Digital Marketing" },
  { slug: "video-animation", label: "Video & Animation" },
  { slug: "data-ai", label: "Data & AI" },
  { slug: "programming-technology", label: "Programming & Technology" },
  { slug: "business", label: "Business" },
];

export const DELIVERY_OPTIONS = [
  { value: "any", label: "Anytime" },
  { value: "1", label: "Up to 24 hours (Rush)" },
  { value: "3", label: "Up to 3 days" },
  { value: "7", label: "Up to 7 days" },
];

export const BUDGET_CHIPS = [
  { label: "Under ₹2,000", min: "", max: "2000" },
  { label: "₹2,000 - ₹5,000", min: "2000", max: "5000" },
  { label: "₹5,000 - ₹10,000", min: "5000", max: "10000" },
  { label: "₹10,000+", min: "10000", max: "" },
];

export const SELLER_TIERS = [
  { key: "pro", label: "Pro Verified", isPro: true },
  { key: "top_rated", label: "Top Rated" },
  { key: "level2", label: "Level 2 Seller" },
  { key: "rising", label: "Rising Talent" },
];

export default function FilterSidebar({
  selectedCategory = "all",
  setSelectedCategory,
  deliveryTime = "any",
  setDeliveryTime,
  minBudget = "",
  setMinBudget,
  maxBudget = "",
  setMaxBudget,
  selectedTiers = [],
  setSelectedTiers,
  minRating = "0",
  setMinRating,
  categoryCounts = {},
  totalCount = 0,
  onApply,
  onReset,
}) {
  function handleCategoryChange(slug) {
    if (setSelectedCategory) {
      setSelectedCategory(slug);
    }
  }

  function toggleTier(tierKey) {
    if (setSelectedTiers) {
      setSelectedTiers((prev) =>
        prev.includes(tierKey) ? prev.filter((item) => item !== tierKey) : [...prev, tierKey]
      );
    }
  }

  const activeCount =
    (selectedCategory && selectedCategory !== "all" ? 1 : 0) +
    (deliveryTime !== "any" ? 1 : 0) +
    (selectedTiers?.length || 0) +
    (minRating && minRating !== "0" ? 1 : 0) +
    (minBudget || maxBudget ? 1 : 0);

  return (
    <aside aria-label="Filters" className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
      {/* Filters Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-violet-600" />
          <h2 className="font-sans text-sm font-bold text-slate-900">
            Filters
          </h2>
        </div>
        {activeCount > 0 && (
          <span className="rounded-md bg-violet-50 px-2 py-0.5 text-[11px] font-bold text-violet-700 border border-violet-100">
            {activeCount} Active
          </span>
        )}
      </div>

      <div className="space-y-6 pt-4 text-xs">
        {/* Service Type / Category */}
        <div>
          <h3 className="font-semibold text-slate-800 uppercase tracking-wider text-[11px]">
            Service Categories
          </h3>
          <div className="mt-3 space-y-2">
            {SERVICE_TYPE_CATEGORIES.map((st) => {
              const isSelected = (selectedCategory || "all") === st.slug;
              const count = st.slug === "all" ? totalCount : categoryCounts[st.slug] || 0;

              return (
                <label
                  key={st.slug}
                  className="flex cursor-pointer items-center justify-between text-slate-600 hover:text-slate-900 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="serviceTypeRadio"
                      value={st.slug}
                      checked={isSelected}
                      onChange={() => handleCategoryChange(st.slug)}
                      className="h-4 w-4 accent-violet-600 cursor-pointer"
                    />
                    <span className={isSelected ? "font-bold text-violet-700" : ""}>
                      {st.label}
                    </span>
                  </div>
                  {st.slug !== "all" && count > 0 && (
                    <span className="text-[10px] text-slate-400 font-medium">({count})</span>
                  )}
                </label>
              );
            })}
          </div>
        </div>

        {/* Delivery Time */}
        <div className="border-t border-slate-100 pt-5">
          <h3 className="font-semibold text-slate-800 uppercase tracking-wider text-[11px]">
            Delivery Time
          </h3>
          <div className="mt-3 space-y-2">
            {DELIVERY_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2.5 text-slate-600 hover:text-slate-900 transition"
              >
                <input
                  type="radio"
                  name="deliveryTime"
                  value={opt.value}
                  checked={deliveryTime === opt.value}
                  onChange={(e) => setDeliveryTime && setDeliveryTime(e.target.value)}
                  className="h-4 w-4 accent-violet-600 cursor-pointer"
                />
                <span className={deliveryTime === opt.value ? "font-bold text-violet-700" : ""}>
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Budget (INR) */}
        <div className="border-t border-slate-100 pt-5">
          <h3 className="font-semibold text-slate-800 uppercase tracking-wider text-[11px]">
            Budget Range (₹)
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div>
              <p className="text-[10px] text-slate-400 font-medium mb-1">Min (₹)</p>
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 focus-within:border-violet-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-violet-500/10 transition">
                <input
                  type="number"
                  placeholder="0"
                  value={minBudget}
                  onChange={(e) => setMinBudget && setMinBudget(e.target.value)}
                  className="w-full text-xs text-slate-800 bg-transparent focus:outline-none"
                />
              </div>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-medium mb-1">Max (₹)</p>
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 focus-within:border-violet-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-violet-500/10 transition">
                <input
                  type="number"
                  placeholder="Any"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget && setMaxBudget(e.target.value)}
                  className="w-full text-xs text-slate-800 bg-transparent focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Quick chips */}
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {BUDGET_CHIPS.map((chip) => {
              const active = minBudget === chip.min && maxBudget === chip.max;
              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    setMinBudget && setMinBudget(chip.min);
                    setMaxBudget && setMaxBudget(chip.max);
                  }}
                  className={`rounded-lg py-1 px-2 text-[11px] font-medium transition cursor-pointer ${
                    active
                      ? "bg-violet-600 text-white shadow-xs font-semibold"
                      : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-violet-50 hover:text-violet-700"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Seller Tier */}
        <div className="border-t border-slate-100 pt-5">
          <h3 className="font-semibold text-slate-800 uppercase tracking-wider text-[11px]">
            Seller Level
          </h3>
          <div className="mt-3 space-y-2">
            {SELLER_TIERS.map((tier) => {
              const checked = selectedTiers?.includes(tier.key);
              return (
                <label
                  key={tier.key}
                  className="flex cursor-pointer items-center justify-between text-slate-600 hover:text-slate-900 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleTier(tier.key)}
                      className="h-4 w-4 accent-violet-600 rounded cursor-pointer"
                    />
                    <span className={checked ? "font-bold text-violet-700" : ""}>
                      {tier.label}
                    </span>
                  </div>
                  {tier.isPro && (
                    <span className="rounded-md bg-violet-600 px-1.5 py-0.5 text-[9px] font-bold text-white uppercase">
                      PRO
                    </span>
                  )}
                </label>
              );
            })}
          </div>
        </div>

        {/* Minimum Rating */}
        <div className="border-t border-slate-100 pt-5">
          <h3 className="font-semibold text-slate-800 uppercase tracking-wider text-[11px]">
            Customer Rating
          </h3>
          <div className="mt-3 space-y-2">
            <label className="flex cursor-pointer items-center gap-2.5 text-slate-600 hover:text-slate-900 transition">
              <input
                type="radio"
                name="minRating"
                value="4.5"
                checked={minRating === "4.5"}
                onChange={(e) => setMinRating && setMinRating(e.target.value)}
                className="h-4 w-4 accent-violet-600 cursor-pointer"
              />
              <span className="flex items-center gap-1">
                <span className="text-amber-500 font-bold">★</span>
                <span className={minRating === "4.5" ? "font-bold text-violet-700" : ""}>
                  4.5 & up
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-slate-600 hover:text-slate-900 transition">
              <input
                type="radio"
                name="minRating"
                value="4.0"
                checked={minRating === "4.0"}
                onChange={(e) => setMinRating && setMinRating(e.target.value)}
                className="h-4 w-4 accent-violet-600 cursor-pointer"
              />
              <span className="flex items-center gap-1">
                <span className="text-amber-500 font-bold">★</span>
                <span className={minRating === "4.0" ? "font-bold text-violet-700" : ""}>
                  4.0 & up
                </span>
              </span>
            </label>
          </div>
        </div>

        {/* Filter Action Buttons */}
        <div className="space-y-2 border-t border-slate-100 pt-5">
          {onApply && (
            <button
              type="button"
              onClick={onApply}
              className="w-full px-4 py-2.5 bg-violet-600 text-white font-semibold text-xs rounded-xl hover:bg-violet-700 shadow-sm transition cursor-pointer"
            >
              Apply Filters
            </button>
          )}
          <button
            type="button"
            onClick={onReset}
            className="w-full px-4 py-2 border border-slate-200 text-slate-600 font-semibold text-xs rounded-xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
