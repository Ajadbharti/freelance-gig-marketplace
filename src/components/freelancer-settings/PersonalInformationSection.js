"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function PersonalInformationSection({ initialData, onSave }) {
  const { showToast } = useToast();

  const [email, setEmail] = useState(initialData.email);
  const [phone, setPhone] = useState(initialData.phone);
  const [country, setCountry] = useState(initialData.country);
  const [city, setCity] = useState(initialData.city);
  const [state, setState] = useState(initialData.state);
  const [postalCode, setPostalCode] = useState(initialData.postalCode);
  const [timezone, setTimezone] = useState(initialData.timezone);
  const [address, setAddress] = useState(initialData.address);

  function handleReset() {
    setEmail(initialData.email);
    setPhone(initialData.phone);
    setCountry(initialData.country);
    setCity(initialData.city);
    setState(initialData.state);
    setPostalCode(initialData.postalCode);
    setTimezone(initialData.timezone);
    setAddress(initialData.address);
    showToast("Reset personal information", "info");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) {
      showToast("Email address is required", "error");
      return;
    }

    onSave({
      email: email.trim(),
      phone: phone.trim(),
      country,
      city: city.trim(),
      state: state.trim(),
      postalCode: postalCode.trim(),
      timezone,
      address: address.trim(),
    });

    showToast("Personal information updated successfully!", "success");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-7">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-900 font-headline">
          Personal Information
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Manage your contact information, tax residency, and payout localization details.
        </p>
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              Email Address *
            </label>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              Verified
            </span>
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Phone className="w-3.5 h-3.5 text-slate-400" />
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
        </div>
      </div>

      {/* Country & Timezone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            Country / Region *
          </label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 transition cursor-pointer"
          >
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Germany">Germany</option>
            <option value="Australia">Australia</option>
            <option value="India">India</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            Timezone
          </label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 transition cursor-pointer"
          >
            <option value="Pacific Time (US & Canada) - UTC-8">Pacific Time (US & Canada) - UTC-8</option>
            <option value="Eastern Time (US & Canada) - UTC-5">Eastern Time (US & Canada) - UTC-5</option>
            <option value="Greenwich Mean Time - UTC+0">Greenwich Mean Time - UTC+0</option>
            <option value="Central European Time - UTC+1">Central European Time - UTC+1</option>
            <option value="India Standard Time - UTC+5:30">India Standard Time - UTC+5:30</option>
          </select>
        </div>
      </div>

      {/* Street Address */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          Street Address
        </label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="e.g. 428 Brannan St, Suite 300"
          className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
        />
      </div>

      {/* City, State, Postal Code */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">City</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">State / Province</label>
          <input
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Postal / ZIP Code</label>
          <input
            type="text"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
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
