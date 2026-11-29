"use client";

import { useState } from "react";
import Image from "next/image";
import { Sliders, Upload, Mail, Phone, MapPin, Globe, Clock, Save, RotateCcw, Check } from "lucide-react";
import { LANGUAGES_OPTIONS, TIMEZONES_OPTIONS } from "./adminSettingsData";

export default function AdminGeneralSettings({
  data,
  onChange,
  onSave,
  onReset,
  isSaving = false,
}) {
  const [logoPreview, setLogoPreview] = useState(data.logoUrl || null);

  function handleLogoUpload(e) {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoPreview(url);
      onChange("logoUrl", url);
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
            <Sliders className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            General Platform Settings
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Manage core platform identity, customer-facing brand assets, communication emails, and internationalization.
        </p>
      </div>

      <div className="space-y-6">
        {/* Platform Name & Logo Upload */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Platform Name */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Platform Name
            </label>
            <input
              type="text"
              value={data.platformName || ""}
              onChange={(e) => onChange("platformName", e.target.value)}
              placeholder="e.g. GigMarket"
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1 block">
              Used across client emails, invoice headers, and search meta tags.
            </span>
          </div>

          {/* Logo Upload & Preview */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Platform Logo
            </label>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-xs shadow-violet-500/20 shrink-0">
                G
              </div>
              <div className="flex-1">
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 transition cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-violet-600" />
                  <span>Upload New Logo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>
                <span className="text-[11px] text-slate-400 block mt-1">
                  SVG, PNG, or WebP. Recommended 256x256px square.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Description */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5">
            Platform Meta Description
          </label>
          <textarea
            rows={3}
            value={data.description || ""}
            onChange={(e) => onChange("description", e.target.value)}
            placeholder="Describe what GigMarket offers to clients and freelancers..."
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 leading-relaxed"
          />
          <span className="text-[11px] text-slate-400 mt-1 block">
            Used as platform fallback metadata in social sharing cards and search engines.
          </span>
        </div>

        {/* Support Email & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-violet-600" />
              <span>Public Support Email</span>
            </label>
            <input
              type="email"
              value={data.supportEmail || ""}
              onChange={(e) => onChange("supportEmail", e.target.value)}
              placeholder="support@gigmarket.com"
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-violet-600" />
              <span>Contact Phone</span>
            </label>
            <input
              type="tel"
              value={data.contactPhone || ""}
              onChange={(e) => onChange("contactPhone", e.target.value)}
              placeholder="+1 (888) 444-4447"
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
          </div>
        </div>

        {/* Contact Address */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-violet-600" />
            <span>Corporate Mailing Address</span>
          </label>
          <input
            type="text"
            value={data.contactAddress || ""}
            onChange={(e) => onChange("contactAddress", e.target.value)}
            placeholder="100 Montgomery St, San Francisco, CA"
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
          />
        </div>

        {/* Language & Timezone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-violet-600" />
              <span>Default Platform Language</span>
            </label>
            <select
              value={data.defaultLanguage || "en-US"}
              onChange={(e) => onChange("defaultLanguage", e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
            >
              {LANGUAGES_OPTIONS.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-violet-600" />
              <span>System Server Timezone</span>
            </label>
            <select
              value={data.timezone || "UTC"}
              onChange={(e) => onChange("timezone", e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
            >
              {TIMEZONES_OPTIONS.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Section</span>
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 shadow-xs shadow-violet-500/20 transition cursor-pointer disabled:opacity-60"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{isSaving ? "Saving..." : "Save General Settings"}</span>
        </button>
      </div>
    </div>
  );
}
