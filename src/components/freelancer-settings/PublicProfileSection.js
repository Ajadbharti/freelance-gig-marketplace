"use client";

import { useState, useRef, useEffect } from "react";
import {
  Camera,
  Check,
  ExternalLink,
  Globe,
  MapPin,
  Sparkles,
  Upload,
  User,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function PublicProfileSection({ initialData, onSave }) {
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [avatar, setAvatar] = useState(initialData.avatar);
  const [name, setName] = useState(initialData.name);
  const [title, setTitle] = useState(initialData.title);
  const [location, setLocation] = useState(initialData.location);
  const [bio, setBio] = useState(initialData.bio);
  const [availability, setAvailability] = useState(initialData.availability || "Available Now");
  const [hourlyRate, setHourlyRate] = useState(initialData.hourlyRate || 85);
  const [profileSlug, setProfileSlug] = useState(initialData.profileSlug || "alex-morgan");

  // Keep fields synchronized when user/initialData loads asynchronously
  useEffect(() => {
    if (initialData) {
      if (initialData.name) setName(initialData.name);
      if (initialData.title) setTitle(initialData.title);
      if (initialData.location) setLocation(initialData.location);
      if (initialData.bio) setBio(initialData.bio);
      if (initialData.avatar) setAvatar(initialData.avatar);
      if (initialData.hourlyRate) setHourlyRate(initialData.hourlyRate);
    }
  }, [initialData?.name, initialData?.title, initialData?.avatar, initialData?.bio]);

  const availabilityOptions = [
    { id: "Available Now", label: "Available Now", dot: "bg-emerald-500", desc: "Taking on new client projects" },
    { id: "Part-Time", label: "Part-Time", dot: "bg-blue-500", desc: "Limited weekly availability (10-20 hrs)" },
    { id: "Busy", label: "Busy / Booked", dot: "bg-amber-500", desc: "Currently booked on contracts" },
    { id: "On Leave", label: "On Leave", dot: "bg-slate-400", desc: "Temporarily away from GigMarket" },
  ];

  function handlePhotoUpload(e) {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast("Photo must be less than 5MB", "error");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAvatar(event.target.result);
          showToast("Profile photo selected! Click 'Save Changes' to apply.", "info");
        }
      };
      reader.readAsDataURL(file);
    }
  }

  function handleReset() {
    setName(initialData.name);
    setTitle(initialData.title);
    setLocation(initialData.location);
    setBio(initialData.bio);
    setAvailability(initialData.availability);
    setHourlyRate(initialData.hourlyRate);
    setAvatar(initialData.avatar);
    showToast("Changes reset to original", "info");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      showToast("Please provide your full name", "error");
      return;
    }
    if (!title.trim()) {
      showToast("Please provide a professional title", "error");
      return;
    }

    onSave({
      name: name.trim(),
      title: title.trim(),
      location: location.trim(),
      bio: bio.trim(),
      availability,
      hourlyRate: Number(hourlyRate),
      avatar,
      profileSlug,
    });
    showToast("Public profile updated successfully!", "success");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-7">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            Public Profile & Basic Information
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            This information is shown to potential clients visiting your public GigMarket profile.
          </p>
        </div>
        <a
          href={`/freelancers/profile`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 self-start sm:self-center transition shadow-2xs"
        >
          <span>View Public Profile</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </a>
      </div>

      {/* Profile Photo Upload */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider font-headline">
          Profile Photo
        </label>
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoUpload}
            accept="image/*"
            className="hidden"
          />

          <div className="relative group shrink-0">
            <img
              src={avatar}
              alt={name}
              className="w-24 h-24 rounded-3xl object-cover ring-4 ring-slate-100 shadow-sm group-hover:opacity-90 transition"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-violet-600 hover:bg-violet-700 text-white flex items-center justify-center shadow-md transition cursor-pointer"
              title="Upload new photo"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5 text-center sm:text-left">
            <h4 className="text-sm font-bold text-slate-900">Upload a professional headshot</h4>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              JPG, PNG or WebP. Recommended 400x400px. High quality photos with clear lighting increase client inquiries by 32%.
            </p>
            <div className="flex items-center gap-2 pt-1 justify-center sm:justify-start">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3.5 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold transition cursor-pointer border border-violet-200/70"
              >
                Change Photo
              </button>
              <button
                type="button"
                onClick={() => setAvatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=320&q=80")}
                className="px-3.5 py-1.5 rounded-xl text-slate-500 hover:text-slate-800 text-xs font-semibold hover:bg-slate-100 transition cursor-pointer"
              >
                Reset Default
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full Name & Professional Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Full Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Professional Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Full Stack Web & Cloud Architect"
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
        </div>
      </div>

      {/* Location & Hourly Rate */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            Display Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. San Francisco, CA, USA"
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Default Hourly Rate ($ USD)</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
            <input
              type="number"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
              className="w-full pl-8 pr-12 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition font-bold"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-semibold">/ hr</span>
          </div>
        </div>
      </div>

      {/* Professional Bio */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-700">Short Professional Bio</label>
          <span className="text-[11px] text-slate-400 font-medium">
            {bio.length} / 500 characters
          </span>
        </div>
        <textarea
          rows={4}
          maxLength={500}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Summarize your background, core technical focus, and achievements..."
          className="w-full p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 leading-relaxed resize-none transition"
        />
      </div>

      {/* Availability Status */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold text-slate-700 block uppercase tracking-wider font-headline">
          Availability Status
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {availabilityOptions.map((opt) => {
            const isSelected = availability === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => setAvailability(opt.id)}
                className={`p-3.5 rounded-2xl border transition cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-violet-50/80 border-violet-500 ring-2 ring-violet-500/10 shadow-2xs"
                    : "bg-slate-50/50 border-slate-200 hover:bg-slate-100/70"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${opt.dot}`} />
                    <span className="text-xs font-bold text-slate-900">{opt.label}</span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-violet-600" />}
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">{opt.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Buttons */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-sm transition cursor-pointer"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}
