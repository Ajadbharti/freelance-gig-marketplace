"use client";

import { useState } from "react";
import {
  UploadCloud,
  Image as ImageIcon,
  FileText,
  Video,
  X,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  RefreshCw,
  Film,
} from "lucide-react";

export default function Step4Gallery({
  gallery,
  onChange,
  errors = {},
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(100);

  // Simulated preset sample covers for easy one-click testing
  const sampleCovers = [
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
  ];

  function handleCoverChange(url) {
    setUploading(true);
    setUploadProgress(45);
    setTimeout(() => {
      setUploadProgress(100);
      setUploading(false);
      onChange({
        ...gallery,
        coverImage: url,
      });
    }, 300);
  }

  function handleRemoveCover() {
    onChange({
      ...gallery,
      coverImage: "",
    });
  }

  function handleAddAdditionalImage(url) {
    if ((gallery.additionalImages || []).length >= 3) return;
    onChange({
      ...gallery,
      additionalImages: [...(gallery.additionalImages || []), url],
    });
  }

  function handleRemoveAdditionalImage(index) {
    onChange({
      ...gallery,
      additionalImages: (gallery.additionalImages || []).filter((_, i) => i !== index),
    });
  }

  function handleTogglePdf() {
    if (gallery.portfolioPdf) {
      onChange({ ...gallery, portfolioPdf: null });
    } else {
      onChange({
        ...gallery,
        portfolioPdf: {
          name: "Alex_Morgan_Enterprise_NextJS_CaseStudy.pdf",
          size: "3.4 MB",
        },
      });
    }
  }

  function handleToggleVideo() {
    if (gallery.videoUrl) {
      onChange({ ...gallery, videoUrl: null });
    } else {
      onChange({
        ...gallery,
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      });
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-headline text-lg sm:text-xl font-bold text-slate-900">
          Gig Gallery &amp; Visual Showcase
        </h2>
        <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1">
          Upload eye-catching media that represents your work. High-resolution visuals increase client orders by over 40%.
        </p>
      </div>

      {/* 1. Main Cover Image (Required) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
            <ImageIcon className="w-4 h-4 text-violet-600" />
            <span>Primary Gig Cover Image</span>
            <span className="text-rose-500">*</span>
          </label>
          <span className="text-xs text-slate-400 font-sans">
            Recommended: 1280 x 769 px (16:9) · Max 10MB
          </span>
        </div>

        {gallery.coverImage ? (
          /* Image Preview Box */
          <div className="relative aspect-video max-w-2xl rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 group shadow-sm">
            <img
              src={gallery.coverImage}
              alt="Gig Cover Preview"
              className="h-full w-full object-cover"
            />
            <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-white text-[11px] font-mono font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Primary Marketplace Cover</span>
            </div>

            {/* Hover Actions */}
            <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  handleCoverChange(
                    sampleCovers[
                      (sampleCovers.indexOf(gallery.coverImage) + 1) %
                        sampleCovers.length
                    ]
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-semibold hover:bg-slate-50 shadow-md transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Replace Image</span>
              </button>
              <button
                type="button"
                onClick={handleRemoveCover}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 shadow-md transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        ) : (
          /* Upload Dropzone */
          <div className="border-2 border-dashed border-violet-300 rounded-3xl p-8 sm:p-12 text-center bg-violet-50/20 hover:bg-violet-50/40 transition flex flex-col items-center justify-center max-w-2xl cursor-pointer">
            <div className="h-14 w-14 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center mb-3">
              <UploadCloud className="w-7 h-7" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-800">
              Drag and drop your primary cover, or browse
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Supports JPEG, PNG, WebP up to 10MB
            </p>

            {/* Quick sample pickers */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[11px] font-semibold text-slate-400">
                Or pick a sample:
              </span>
              {sampleCovers.slice(0, 3).map((url, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleCoverChange(url)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-violet-400 text-[11px] font-medium text-slate-700 shadow-2xs"
                >
                  Preset #{i + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {errors.coverImage && (
          <p className="text-xs text-rose-600 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.coverImage}</span>
          </p>
        )}
      </div>

      {/* 2. Additional Gig Images (Up to 3) */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
              <span>Additional Gig Images</span>
              <span className="text-xs font-mono font-normal text-slate-400">
                ({(gallery.additionalImages || []).length}/3)
              </span>
            </label>
            <p className="text-xs text-slate-500 font-sans mt-0.5">
              Add screenshots, dashboard mockups, or UI closeups.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(gallery.additionalImages || []).map((imgUrl, index) => (
            <div
              key={index}
              className="relative aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 group shadow-2xs"
            >
              <img
                src={imgUrl}
                alt={`Additional ${index + 1}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => handleRemoveAdditionalImage(index)}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-rose-600 transition cursor-pointer shadow-md"
                title="Remove image"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          {/* Add more slot if less than 3 */}
          {(gallery.additionalImages || []).length < 3 && (
            <button
              type="button"
              onClick={() =>
                handleAddAdditionalImage(
                  sampleCovers[
                    ((gallery.additionalImages || []).length + 1) %
                      sampleCovers.length
                  ]
                )
              }
              className="aspect-video rounded-2xl border-2 border-dashed border-slate-200 hover:border-violet-400 bg-slate-50/60 hover:bg-violet-50/30 transition flex flex-col items-center justify-center p-4 text-center cursor-pointer"
            >
              <UploadCloud className="w-6 h-6 text-slate-400 mb-1" />
              <span className="text-xs font-semibold text-slate-700">
                Add Image
              </span>
              <span className="text-[10px] text-slate-400">
                Slot {(gallery.additionalImages || []).length + 1} of 3
              </span>
            </button>
          )}
        </div>
      </div>

      {/* 3. Portfolio Sample Documents (PDF) */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div>
          <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-indigo-600" />
            <span>Portfolio Documents / Case Studies</span>
          </label>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Upload in-depth PDF documentation, architecture diagrams, or client case studies (Max 20MB).
          </p>
        </div>

        {gallery.portfolioPdf ? (
          <div className="flex items-center justify-between p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 max-w-xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {gallery.portfolioPdf.name}
                </p>
                <span className="text-[11px] text-indigo-700 font-mono">
                  {gallery.portfolioPdf.size} · PDF Attached
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleTogglePdf}
              className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
              title="Remove PDF"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleTogglePdf}
            className="flex items-center gap-3 p-4 rounded-2xl border-2 border-dashed border-slate-200 hover:border-indigo-400 bg-slate-50/60 hover:bg-indigo-50/20 transition cursor-pointer max-w-xl text-left"
          >
            <div className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800">
                Attach Project Case Study PDF
              </p>
              <span className="text-[10px] text-slate-400">
                Supports PDF up to 20MB
              </span>
            </div>
          </button>
        )}
      </div>

      {/* 4. Optional Gig Video */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div>
          <label className="text-xs sm:text-sm font-bold text-slate-800 font-sans flex items-center gap-1.5">
            <Video className="w-4 h-4 text-violet-600" />
            <span>Optional Gig Introduction Video</span>
            <span className="text-xs text-slate-400 font-normal">(Optional)</span>
          </label>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Videos under 75 seconds can increase your conversion rate by 200%. Supported: MP4, WebM (Max 50MB).
          </p>
        </div>

        {gallery.videoUrl ? (
          <div className="relative aspect-video max-w-md rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 group">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-12 w-12 rounded-full bg-white/90 text-violet-600 flex items-center justify-center shadow-lg">
                <Film className="w-6 h-6" />
              </div>
            </div>
            <div className="absolute bottom-2 left-3 text-white text-[10px] font-mono">
              intro_sample_video.mp4 (0:48)
            </div>
            <button
              type="button"
              onClick={handleToggleVideo}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-rose-600 transition cursor-pointer"
              title="Remove Video"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleToggleVideo}
            className="flex items-center gap-3 p-4 rounded-2xl border-2 border-dashed border-slate-200 hover:border-violet-400 bg-slate-50/60 hover:bg-violet-50/20 transition cursor-pointer max-w-xl text-left"
          >
            <div className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800">
                Add Introduction Video (MP4 / WebM)
              </p>
              <span className="text-[10px] text-slate-400">
                Max 75 seconds · Up to 50MB
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
