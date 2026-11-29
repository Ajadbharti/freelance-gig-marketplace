"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Check,
  Code2,
  ExternalLink,
  Eye,
  Globe,
  Share2,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function ProjectPreviewModal({
  isOpen,
  onClose,
  project,
}) {
  const { showToast } = useToast();
  const [activeImage, setActiveImage] = useState(null);

  if (!isOpen || !project) return null;

  const currentCover = activeImage || project.coverImage;
  const gallery = [project.coverImage, ...(project.galleryImages || [])];
  const uniqueGallery = Array.from(new Set(gallery));

  function handleShare() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast("Project link copied to clipboard!", "success");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]">
        
        {/* Top Bar with Back Button & Share */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
              title="Share Project"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* 1. Large Cover Image */}
          <div className="relative aspect-16/9 sm:aspect-21/9 rounded-2xl overflow-hidden bg-slate-900 shadow-md">
            <img
              src={currentCover}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-600 text-white shadow-md">
                {project.category}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  project.status === "Published"
                    ? "bg-emerald-500 text-white"
                    : "bg-amber-500 text-white"
                }`}
              >
                {project.status}
              </span>
            </div>
          </div>

          {/* 2. Gallery Thumbnails */}
          {uniqueGallery.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
              {uniqueGallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                    currentCover === img
                      ? "border-violet-600 ring-2 ring-violet-500/20"
                      : "border-slate-200 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* 3. Title & Meta Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-headline">
                {project.title}
              </h2>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Completed in {project.completionDate}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  {project.viewsCount?.toLocaleString() || 0} views
                </span>
              </div>
            </div>

            {/* External Links Bar */}
            <div className="flex items-center gap-2.5 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition shadow-xs hover:shadow-sm"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live Project</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              )}

              {project.sourceUrl && (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition shadow-2xs"
                >
                  <Code2 className="w-3.5 h-3.5 text-slate-600" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>

          {/* 4. Technologies & Skills Badges */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-headline">
              Technologies & Architecture Stack
            </h4>
            <div className="flex items-center gap-2 flex-wrap">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-xl bg-violet-50 text-violet-800 text-xs font-semibold border border-violet-100 shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* 5. Project Description */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-headline">
              Project Overview & Engineering Highlights
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {project.detailedDescription || project.shortDescription}
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            Project showcased on Alex Rivera&apos;s Freelancer Profile
          </span>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs cursor-pointer"
          >
            Back to Portfolio
          </button>
        </div>
      </div>
    </div>
  );
}
