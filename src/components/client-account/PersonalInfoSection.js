"use client";

import { useState, useEffect, useRef } from "react";
import { Camera, CheckCircle2, RotateCcw, Save, Trash2, Upload, User } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function PersonalInfoSection({
  currentUser,
  onSaveProfile,
}) {
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "India",
    city: "",
    bio: "",
  });
  const [avatar, setAvatar] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Initialize and sync with currentUser or localStorage
  useEffect(() => {
    let savedLocal = null;
    try {
      const raw = localStorage.getItem("gigmarket:client_personal_info");
      if (raw) savedLocal = JSON.parse(raw);
    } catch {}

    const name = currentUser?.name || savedLocal?.name || "Client";
    const email = currentUser?.email || savedLocal?.email || "";
    const phone = currentUser?.phone || savedLocal?.phone || "+91 98765 43210";
    const country = currentUser?.country || savedLocal?.country || "India";
    const city = currentUser?.city || savedLocal?.city || "";
    const bio = currentUser?.bio || savedLocal?.bio || "";
    const userAvatar = currentUser?.avatar || savedLocal?.avatar || "";

    setFormData({
      name,
      email,
      phone,
      country,
      city,
      bio,
    });
    setAvatar(userAvatar);
  }, [currentUser]);

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleUploadClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      showToast("File size must be under 5MB", "error");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (result) {
        setAvatar(result);
        showToast("Profile photo selected. Click 'Save Changes' to apply.", "info");
      }
    };
    reader.readAsDataURL(file);
  }

  function handleRemovePhoto() {
    setAvatar("");
    showToast("Profile photo removed. Click 'Save Changes' to apply.", "info");
  }

  function handleReset() {
    if (currentUser) {
      setFormData({
        name: currentUser.name || "",
        email: currentUser.email || "",
        phone: currentUser.phone || "",
        country: currentUser.country || "India",
        city: currentUser.city || "",
        bio: currentUser.bio || "",
      });
      setAvatar(currentUser.avatar || "");
    }
    showToast("Reverted changes to original profile information.", "info");
  }

  async function handleSave(e) {
    e.preventDefault();
    setIsSaving(true);
    try {
      const payload = {
        ...formData,
        avatar,
      };

      // 1. Call persistent AuthContext / API updater
      if (onSaveProfile) {
        await onSaveProfile(payload);
      }

      // 2. Persist in localStorage for instant hydration across reloads
      try {
        localStorage.setItem("gigmarket:client_personal_info", JSON.stringify(payload));
      } catch {}

      showToast("Personal information saved and updated successfully!", "success");
    } catch (err) {
      showToast("Failed to save profile: " + err.message, "error");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Hidden file input for photo upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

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
                alt={formData.name || "Client"}
                className="h-24 w-24 rounded-3xl object-cover border-2 border-slate-200 shadow-sm"
              />
            ) : (
              <div className="h-24 w-24 rounded-3xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-headline text-2xl font-bold flex items-center justify-center shadow-sm">
                {(formData.name || "CL")
                  .trim()
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            )}

            <button
              type="button"
              onClick={handleUploadClick}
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
                onClick={handleUploadClick}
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
                required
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
                  <span>Account Email</span>
                </span>
              </div>
              <input
                type="email"
                value={formData.email}
                disabled
                className="w-full rounded-2xl border border-slate-200 bg-slate-100/70 p-3 text-xs sm:text-sm text-slate-500 font-medium cursor-not-allowed"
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
                placeholder="+91 98765 43210"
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
                placeholder="India"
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
                placeholder="New Delhi, India"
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
                placeholder="Brief summary of your company, role, or project hiring requirements."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10 font-medium leading-relaxed"
              />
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
