"use client";

import { useState } from "react";
import { Tag, Sparkles, AlertCircle, HelpCircle, X, Plus } from "lucide-react";
import {
  CATEGORIES_WITH_SUBCATEGORIES,
  SERVICE_TYPES,
  POPULAR_TAGS,
} from "./createGigData";

export default function Step1Overview({
  data,
  onChange,
  errors = {},
}) {
  const [tagInput, setTagInput] = useState("");

  const categories = Object.keys(CATEGORIES_WITH_SUBCATEGORIES);
  const currentSubcategories =
    CATEGORIES_WITH_SUBCATEGORIES[data.category] || [];

  function handleCategoryChange(newCategory) {
    const subcats = CATEGORIES_WITH_SUBCATEGORIES[newCategory] || [];
    onChange({
      category: newCategory,
      subcategory: subcats[0] || "",
    });
  }

  function handleAddTag(tagToAdd) {
    const cleanTag = tagToAdd.trim().replace(/^#/, "");
    if (!cleanTag) return;
    if (data.searchTags.includes(cleanTag)) return;
    if (data.searchTags.length >= 5) return;

    onChange({
      searchTags: [...data.searchTags, cleanTag],
    });
    setTagInput("");
  }

  function handleKeyDownTag(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTag(tagInput);
    }
  }

  function handleRemoveTag(tagToRemove) {
    onChange({
      searchTags: data.searchTags.filter((t) => t !== tagToRemove),
    });
  }

  const titleMax = 80;
  const shortDescMax = 160;

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-headline text-lg sm:text-xl font-bold text-slate-900">
          Gig Overview &amp; Categorization
        </h2>
        <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1">
          Give your gig a clear, descriptive title and choose accurate categories so clients can discover your services easily.
        </p>
      </div>

      <div className="space-y-6">
        {/* 1. Gig Title */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
              <span>Gig Title</span>
              <span className="text-rose-500">*</span>
            </label>
            <span
              className={`text-xs font-mono font-medium ${
                data.title.length > titleMax
                  ? "text-rose-600 font-bold"
                  : data.title.length > titleMax - 15
                  ? "text-amber-600"
                  : "text-slate-400"
              }`}
            >
              {data.title.length} / {titleMax} max
            </span>
          </div>

          <div className="relative">
            <input
              type="text"
              value={data.title}
              maxLength={titleMax + 10}
              onChange={(e) => onChange({ title: e.target.value })}
              placeholder="e.g. I will develop a modern full-stack web application with Next.js and Tailwind"
              className={`w-full px-4 py-3 rounded-2xl border text-xs sm:text-sm text-slate-900 bg-white placeholder:text-slate-400 focus:outline-none transition ${
                errors.title
                  ? "border-rose-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-500/10"
                  : "border-slate-200 focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10"
              }`}
            />
          </div>

          {errors.title && (
            <p className="text-xs text-rose-600 flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.title}</span>
            </p>
          )}

          <p className="text-[11px] text-slate-400 font-sans">
            Tip: Stand out by naming the specific frameworks, technologies, and tangible outcomes you deliver.
          </p>
        </div>

        {/* 2. Category & Subcategory Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Category */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
              <span>Category</span>
              <span className="text-rose-500">*</span>
            </label>

            <select
              value={data.category}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 transition cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Subcategory */}
          <div className="space-y-2">
            <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
              <span>Subcategory</span>
              <span className="text-rose-500">*</span>
            </label>

            <select
              value={data.subcategory}
              onChange={(e) => onChange({ subcategory: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 transition cursor-pointer"
            >
              {currentSubcategories.map((subcat) => (
                <option key={subcat} value={subcat}>
                  {subcat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 3. Service Type */}
        <div className="space-y-2">
          <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
            <span>Service Type</span>
            <span className="text-rose-500">*</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SERVICE_TYPES.map((type) => {
              const isSelected = data.serviceType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => onChange({ serviceType: type })}
                  className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "border-violet-600 bg-violet-50/70 text-violet-950 ring-2 ring-violet-500/20"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <span>{type}</span>
                  <div
                    className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                      isSelected
                        ? "border-violet-600 bg-violet-600"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isSelected && (
                      <div className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Search Tags */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
              <span>Search Tags (Max 5)</span>
              <span className="text-rose-500">*</span>
            </label>
            <span className="text-xs font-mono text-slate-400">
              {data.searchTags.length} / 5 tags
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-2.5 focus-within:border-violet-600 focus-within:ring-4 focus-within:ring-violet-500/10 transition">
            <div className="flex flex-wrap items-center gap-2">
              {data.searchTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-violet-50 border border-violet-200 text-xs font-semibold text-violet-700"
                >
                  <Tag className="w-3 h-3 text-violet-500" />
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="p-0.5 rounded-full text-violet-400 hover:text-violet-800 hover:bg-violet-100 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}

              {data.searchTags.length < 5 && (
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleKeyDownTag}
                  placeholder={
                    data.searchTags.length === 0
                      ? "Type a tag and press Enter (e.g. Next.js)..."
                      : "Add tag..."
                  }
                  className="flex-1 min-w-[140px] px-2 py-1 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
              )}
            </div>
          </div>

          {errors.searchTags && (
            <p className="text-xs text-rose-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.searchTags}</span>
            </p>
          )}

          {/* Popular Tag suggestions */}
          <div className="space-y-1.5 pt-1">
            <span className="text-[11px] font-semibold text-slate-400 block font-sans">
              Suggested for {data.category}:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {POPULAR_TAGS.map((popTag) => {
                const isAdded = data.searchTags.includes(popTag);
                return (
                  <button
                    key={popTag}
                    type="button"
                    disabled={isAdded || data.searchTags.length >= 5}
                    onClick={() => handleAddTag(popTag)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                      isAdded
                        ? "bg-slate-100 text-slate-400 cursor-default"
                        : "bg-slate-50 border border-slate-200 text-slate-600 hover:border-violet-300 hover:text-violet-700"
                    }`}
                  >
                    <Plus className="w-3 h-3" />
                    <span>{popTag}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5. Short Gig Description */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
              <span>Short Gig Description / Tagline</span>
              <span className="text-rose-500">*</span>
            </label>
            <span
              className={`text-xs font-mono font-medium ${
                data.shortDescription.length > shortDescMax
                  ? "text-rose-600 font-bold"
                  : "text-slate-400"
              }`}
            >
              {data.shortDescription.length} / {shortDescMax}
            </span>
          </div>

          <textarea
            rows={3}
            maxLength={shortDescMax + 10}
            value={data.shortDescription}
            onChange={(e) => onChange({ shortDescription: e.target.value })}
            placeholder="A compelling 1-2 sentence summary of what clients will receive..."
            className={`w-full px-4 py-3 rounded-2xl border text-xs sm:text-sm text-slate-900 bg-white placeholder:text-slate-400 focus:outline-none transition ${
              errors.shortDescription
                ? "border-rose-400 focus:border-rose-600 focus:ring-4 focus:ring-rose-500/10"
                : "border-slate-200 focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10"
            }`}
          />

          {errors.shortDescription && (
            <p className="text-xs text-rose-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errors.shortDescription}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
