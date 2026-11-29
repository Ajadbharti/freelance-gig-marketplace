"use client";

import { useState } from "react";
import { Camera, CheckCircle2, RotateCcw, Save, Trash2, Upload, User } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function PersonalInfoSection({
  initialUser = {
    name: "John Doe",
    email: "john.doe@northstarlabs.io",
    phone: "+1 (555) 234-5678",
    country: "United States",
    city: "San Francisco, CA",
    bio: "VP of Product at Northstar Labs. Hiring top frontend engineers and brand visual designers for our next-generation SaaS product rollout.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
  },
}) {
  const { showToast } = useToast();

  const [formData, setFormData] = useState(initialUser);
  const [avatar, setAvatar] = useState(initialUser.avatar);
  const [isSaving, setIsSaving] = useState(false);

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleUploadPhoto() {
    showToast("Photo upload dialog opened. Select JPG or PNG up to 5MB.", "info");
  }

  function handleRemovePhoto() {
    setAvatar(null);
    showToast("Profile photo removed. Default initials avatar will be used.", "info");
  }

  function handleReset() {
    setFormData(initialUser);
    setAvatar(initialUser.avatar);
    showToast("Reverted changes to original profile information.", "info");
  }

  function handleSave(e) {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showToast("Personal information updated successfully!", "success");
    }, 600);
  }

  return (
    <div className="space-y-6">
      
      {/* 1. Profile Photo Banner Card */}
      <section id="section-photo" className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-4">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Profile Photo
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            This image will be displayed to freelancers across project briefs and message threads.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5 pt-2">
          {/* Avatar Preview */}
          <div className="relative group shrink-0">
            {avatar ? (
              <img
                src={avatar}
                alt={formData.name}
                className="h-24 w-24 rounded-3xl object-cover border-2 border-slate-200 shadow-sm"
              />
            ) : (
              <div className="h-24 w-24 rounded-3xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-headline text-2xl font-bold flex items-center justify-center shadow-sm">
                {formData.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            )}

            <button
              type="button"
              onClick={handleUploadPhoto}
              className="absolute inset-0 rounded-3xl bg-slate-950/40 text-white opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1 transition cursor-pointer backdrop-blur-2xs"
            >
              <Camera className="w-5 h-5" />
              <span className="text-[10px] font-bold">Change</span>
            </button>
          </div>

          {/* Photo Actions & Notes */}
          <div className="space-y-3 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <button
                type="button"
                onClick={handleUploadPhoto}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload New Photo</span>
              </button>

              {avatar && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-600 text-xs font-semibold transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove Photo</span>
                </button>
              )}
            </div>

            <p className="text-[11px] text-slate-400 font-sans leading-normal">
              Supported formats: JPG, GIF, or PNG. Maximum file size: 5MB. Recommended resolution: at least 400x400px.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Personal Information Form Card */}
      <section id="section-personal" className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Personal Information
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Update your public profile details and regional contact settings.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Full Name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 font-medium"
              />
            </div>

            {/* Email Address (Verified) */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700">
                  Email Address
                </label>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Verified</span>
                </span>
              </div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 font-medium"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 font-medium"
              />
            </div>

            {/* Country */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Country
              </label>
              <input
                type="text"
                value={formData.country}
                onChange={(e) => handleChange("country", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 font-medium"
              />
            </div>

            {/* City */}
            <div className="sm:col-span-2 space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                City / Location
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleChange("city", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 font-medium"
              />
            </div>

            {/* Short Bio */}
            <div className="sm:col-span-2 space-y-1">
              <label className="block text-xs font-bold text-slate-700">
                Professional Bio
              </label>
              <textarea
                value={formData.bio}
                onChange={(e) => handleChange("bio", e.target.value)}
                rows={3}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 font-medium leading-relaxed"
              />
              <p className="text-[11px] text-slate-400">
                Brief summary of your company, role, or team hiring needs.
              </p>
            </div>

          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-md shadow-violet-500/20 transition cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? "Saving Changes..." : "Save Changes"}</span>
            </button>
          </div>
        </form>
      </section>

    </div>
  );
}
