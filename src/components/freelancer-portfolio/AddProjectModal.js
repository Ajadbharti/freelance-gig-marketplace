"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  Check,
  Code2,
  Globe,
  Image as ImageIcon,
  Plus,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { PORTFOLIO_CATEGORIES } from "./portfolioData";
import { useToast } from "@/components/ui/ToastProvider";

const PRESET_COVERS = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
];

export default function AddProjectModal({
  isOpen,
  onClose,
  onSaveProject,
  initialProject,
}) {
  const { showToast } = useToast();

  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [detailedDescription, setDetailedDescription] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [technologies, setTechnologies] = useState([]);
  const [techInput, setTechInput] = useState("");
  const [coverImage, setCoverImage] = useState(PRESET_COVERS[0]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [newGalleryUrl, setNewGalleryUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [completionDate, setCompletionDate] = useState("Nov 2026");

  // Populate if editing
  useEffect(() => {
    if (initialProject) {
      setTitle(initialProject.title || "");
      setShortDescription(initialProject.shortDescription || "");
      setDetailedDescription(initialProject.detailedDescription || "");
      setCategory(initialProject.category || "Web Development");
      setTechnologies(initialProject.technologies || []);
      setCoverImage(initialProject.coverImage || PRESET_COVERS[0]);
      setGalleryImages(initialProject.galleryImages || []);
      setLiveUrl(initialProject.liveUrl || "");
      setSourceUrl(initialProject.sourceUrl || "");
      setCompletionDate(initialProject.completionDate || "Nov 2026");
    } else {
      setTitle("");
      setShortDescription("");
      setDetailedDescription("");
      setCategory("Web Development");
      setTechnologies(["Next.js", "TypeScript", "Tailwind CSS"]);
      setCoverImage(PRESET_COVERS[0]);
      setGalleryImages([]);
      setLiveUrl("");
      setSourceUrl("");
      setCompletionDate("Nov 2026");
    }
  }, [initialProject, isOpen]);

  if (!isOpen) return null;

  function handleAddTech() {
    if (techInput.trim() && !technologies.includes(techInput.trim())) {
      setTechnologies([...technologies, techInput.trim()]);
      setTechInput("");
    }
  }

  function handleRemoveTech(t) {
    setTechnologies(technologies.filter((tech) => tech !== t));
  }

  function handleAddGalleryImage() {
    if (newGalleryUrl.trim() && !galleryImages.includes(newGalleryUrl.trim())) {
      setGalleryImages([...galleryImages, newGalleryUrl.trim()]);
      setNewGalleryUrl("");
    }
  }

  function handleRemoveGalleryImage(index) {
    setGalleryImages(galleryImages.filter((_, i) => i !== index));
  }

  function handleSubmit(status) {
    if (!title.trim()) {
      showToast("Please provide a project title", "error");
      return;
    }
    if (!shortDescription.trim()) {
      showToast("Please write a short description", "error");
      return;
    }

    const payload = {
      id: initialProject ? initialProject.id : `proj-${Date.now()}`,
      title: title.trim(),
      shortDescription: shortDescription.trim(),
      detailedDescription: detailedDescription.trim() || shortDescription.trim(),
      category,
      technologies: technologies.length > 0 ? technologies : ["General Tech"],
      coverImage: coverImage.trim() || PRESET_COVERS[0],
      galleryImages: galleryImages.length > 0 ? galleryImages : [coverImage],
      completionDate,
      status, // 'Published' | 'Draft'
      viewsCount: initialProject ? initialProject.viewsCount : 0,
      liveUrl: liveUrl.trim(),
      sourceUrl: sourceUrl.trim(),
    };

    onSaveProject(payload);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 font-headline">
              {initialProject ? "Edit Portfolio Project" : "Add New Project"}
            </h3>
            <p className="text-xs text-slate-500">
              Provide project details, screenshots, and live demo links to display in your portfolio.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body - Scrollable */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
          {/* Project Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Project Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. SaaS Metrics & Revenue Analytics Dashboard"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10"
            />
          </div>

          {/* Short Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Short Summary *</label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="A brief 1-2 sentence overview shown on your project cards..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10"
            />
          </div>

          {/* Category & Completion Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600 cursor-pointer"
              >
                {PORTFOLIO_CATEGORIES.filter((c) => c !== "All Categories").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Completion Date</label>
              <input
                type="text"
                value={completionDate}
                onChange={(e) => setCompletionDate(e.target.value)}
                placeholder="e.g. Nov 2026"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600"
              />
            </div>
          </div>

          {/* Detailed Project Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Detailed Description</label>
            <textarea
              rows={4}
              value={detailedDescription}
              onChange={(e) => setDetailedDescription(e.target.value)}
              placeholder="Describe the problem, architectural decisions, technologies used, and business outcome..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600 leading-relaxed resize-none"
            />
          </div>

          {/* Technologies & Skills Tag Input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Technologies & Skills Used</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddTech();
                  }
                }}
                placeholder="e.g. Next.js, Docker, Stripe, Redis..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600 text-xs"
              />
              <button
                type="button"
                onClick={handleAddTech}
                className="px-3.5 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 cursor-pointer"
              >
                Add Skill
              </button>
            </div>

            {/* Rendered Skill Chips */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 text-xs font-semibold border border-violet-200/70"
                >
                  <span>{tech}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTech(tech)}
                    className="text-violet-400 hover:text-violet-800 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Cover Image Upload / Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Project Cover Image</label>
            <input
              type="text"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="Paste image URL (or select from presets below)"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600 text-xs"
            />

            {/* Presets Grid */}
            <div className="grid grid-cols-5 gap-2 pt-1">
              {PRESET_COVERS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCoverImage(preset)}
                  className={`aspect-16/10 rounded-xl overflow-hidden border-2 transition cursor-pointer relative ${
                    coverImage === preset
                      ? "border-violet-600 ring-2 ring-violet-500/20"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={preset} alt={`Preset ${idx + 1}`} className="w-full h-full object-cover" />
                  {coverImage === preset && (
                    <div className="absolute inset-0 bg-violet-600/30 flex items-center justify-center text-white">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* External URLs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                Live Demo / Production URL
              </label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://myproject.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                <Code2 className="w-3.5 h-3.5 text-slate-400" />
                Source Code URL (GitHub/GitLab)
              </label>
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="https://github.com/alexrivera/repo"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-violet-600"
              />
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
          >
            Cancel
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSubmit("Draft")}
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-xs font-bold transition cursor-pointer shadow-2xs"
            >
              Save as Draft
            </button>
            <button
              type="button"
              onClick={() => handleSubmit("Published")}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs font-bold transition shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{initialProject ? "Save Changes" : "Publish Project"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
