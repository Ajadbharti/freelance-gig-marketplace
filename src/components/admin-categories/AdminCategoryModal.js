"use client";

import { useState, useEffect } from "react";
import {
  AVAILABLE_ICONS,
} from "./adminCategoriesData";
import { renderCategoryIcon } from "./AdminCategoriesGrid";
import { Check, Image as ImageIcon, Sparkles, X } from "lucide-react";

export default function AdminCategoryModal({
  isOpen,
  mode = "add", // 'add' | 'edit'
  category = null,
  onClose,
  onSave,
}) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [icon, setIcon] = useState("Code");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [status, setStatus] = useState("Active");
  const [subcategoriesText, setSubcategoriesText] = useState("");
  const [topSkillsText, setTopSkillsText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Sync state with selected category on open or mode switch
  useEffect(() => {
    if (category && mode === "edit") {
      setName(category.name || "");
      setSlug(category.slug || "");
      setIcon(category.icon || "Code");
      setDescription(category.description || "");
      setCoverImage(category.coverImage || "");
      setStatus(category.status || "Active");
      setSubcategoriesText(
        category.subcategories ? category.subcategories.join(", ") : ""
      );
      setTopSkillsText(
        category.topSkills ? category.topSkills.join(", ") : ""
      );
    } else {
      // Add mode defaults
      setName("");
      setSlug("");
      setIcon("Code");
      setDescription("");
      setCoverImage("");
      setStatus("Active");
      setSubcategoriesText("");
      setTopSkillsText("");
    }
    setErrors({});
  }, [category, mode, isOpen]);

  // Auto generate slug from name in 'add' mode
  const handleNameChange = (val) => {
    setName(val);
    if (mode === "add") {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setSlug(generatedSlug);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Category name is required";
    if (!slug.trim()) newErrors.slug = "URL slug is required";
    if (!description.trim()) newErrors.description = "Description is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const parsedSubcategories = subcategoriesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedTopSkills = topSkillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const categoryData = {
      id: category?.id || `CAT-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      slug: slug.trim(),
      icon,
      description: description.trim(),
      coverImage: coverImage.trim() || null,
      status,
      subcategories:
        parsedSubcategories.length > 0
          ? parsedSubcategories
          : ["General"],
      topSkills:
        parsedTopSkills.length > 0 ? parsedTopSkills : ["Professional"],
      gigsCount: category?.gigsCount ?? 0,
      avgPrice: category?.avgPrice ?? 250,
      totalOrdersDelivered: category?.totalOrdersDelivered ?? 0,
      createdDate:
        category?.createdDate ||
        new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
    };

    setTimeout(() => {
      onSave(categoryData);
      setIsSubmitting(false);
      onClose();
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200/90 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center shadow-xs">
                {renderCategoryIcon(icon, "w-5 h-5")}
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 font-headline leading-tight">
                  {mode === "add" ? "Add New Category" : `Edit ${category?.name}`}
                </h3>
                <p className="text-xs text-slate-500">
                  {mode === "add"
                    ? "Create a new gig category in marketplace taxonomy."
                    : "Update category details, icon, and subcategories."}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {/* Category Name & Slug */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Category Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Artificial Intelligence"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition ${
                    errors.name ? "border-rose-400 bg-rose-50/30" : "border-slate-200"
                  }`}
                />
                {errors.name && (
                  <p className="text-[11px] text-rose-500 font-medium mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  URL Slug <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-mono">
                    /
                  </span>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                    placeholder="artificial-intelligence"
                    className={`w-full pl-6 pr-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition ${
                      errors.slug ? "border-rose-400 bg-rose-50/30" : "border-slate-200"
                    }`}
                  />
                </div>
                {errors.slug && (
                  <p className="text-[11px] text-rose-500 font-medium mt-1">
                    {errors.slug}
                  </p>
                )}
              </div>
            </div>

            {/* Icon Selector Grid */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Category Icon
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {AVAILABLE_ICONS.map((item) => {
                  const isSelected = icon === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIcon(item.id)}
                      className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-medium transition text-left cursor-pointer ${
                        isSelected
                          ? "border-violet-600 bg-violet-50 text-violet-800 shadow-2xs ring-1 ring-violet-500"
                          : "border-slate-200 hover:border-slate-300 text-slate-700 bg-white"
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "bg-violet-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {renderCategoryIcon(item.id, "w-4 h-4")}
                      </div>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Write a clear, concise overview of the services included in this category..."
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition ${
                  errors.description ? "border-rose-400 bg-rose-50/30" : "border-slate-200"
                }`}
              />
              {errors.description && (
                <p className="text-[11px] text-rose-500 font-medium mt-1">
                  {errors.description}
                </p>
              )}
            </div>

            {/* Subcategories (comma-separated) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Subcategories <span className="text-slate-400 normal-case font-normal">(comma-separated)</span>
              </label>
              <input
                type="text"
                value={subcategoriesText}
                onChange={(e) => setSubcategoriesText(e.target.value)}
                placeholder="e.g. LLM Fine-Tuning, Prompt Engineering, Computer Vision, Voice AI"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Subcategories appear as filters and taxonomy branches on category listing pages.
              </p>
            </div>

            {/* Top In-Demand Skills */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Top Skills <span className="text-slate-400 normal-case font-normal">(comma-separated)</span>
              </label>
              <input
                type="text"
                value={topSkillsText}
                onChange={(e) => setTopSkillsText(e.target.value)}
                placeholder="e.g. PyTorch, LangChain, TensorFlow, OpenAI API, HuggingFace"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
              />
            </div>

            {/* Cover Image URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Cover Image URL <span className="text-slate-400 normal-case font-normal">(optional)</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-violet-500/20 focus:border-violet-600 transition"
                />
                <button
                  type="button"
                  onClick={() =>
                    setCoverImage(
                      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80"
                    )
                  }
                  className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium shrink-0 cursor-pointer"
                >
                  Preset Image
                </button>
              </div>
            </div>

            {/* Status Radio */}
            <div className="pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Publication Status
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${
                    status === "Active"
                      ? "border-emerald-500 bg-emerald-50/50 text-emerald-900 ring-1 ring-emerald-500"
                      : "border-slate-200 hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value="Active"
                    checked={status === "Active"}
                    onChange={(e) => setStatus(e.target.value)}
                    className="sr-only"
                  />
                  <div className="w-4 h-4 rounded-full border border-emerald-500 flex items-center justify-center shrink-0">
                    {status === "Active" && (
                      <div className="w-2 h-2 rounded-full bg-emerald-600" />
                    )}
                  </div>
                  <div>
                    <div className="font-bold text-xs">Active</div>
                    <div className="text-[10px] text-slate-500">
                      Live on search & categories menu
                    </div>
                  </div>
                </label>

                <label
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${
                    status === "Inactive"
                      ? "border-amber-500 bg-amber-50/50 text-amber-900 ring-1 ring-amber-500"
                      : "border-slate-200 hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="status"
                    value="Inactive"
                    checked={status === "Inactive"}
                    onChange={(e) => setStatus(e.target.value)}
                    className="sr-only"
                  />
                  <div className="w-4 h-4 rounded-full border border-amber-500 flex items-center justify-center shrink-0">
                    {status === "Inactive" && (
                      <div className="w-2 h-2 rounded-full bg-amber-600" />
                    )}
                  </div>
                  <div>
                    <div className="font-bold text-xs">Inactive (Draft)</div>
                    <div className="text-[10px] text-slate-500">
                      Hidden from public marketplace
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-xs shadow-violet-500/20 transition cursor-pointer disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>
                  {isSubmitting
                    ? "Saving..."
                    : mode === "add"
                    ? "Create Category"
                    : "Save Changes"}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
