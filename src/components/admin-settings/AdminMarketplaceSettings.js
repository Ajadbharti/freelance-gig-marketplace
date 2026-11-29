"use client";

import { ShoppingBag, DollarSign, Award, Layers, Save, RotateCcw } from "lucide-react";
import { CURRENCIES_OPTIONS } from "./adminSettingsData";

export default function AdminMarketplaceSettings({
  data,
  onChange,
  onSave,
  onReset,
  isSaving = false,
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            Marketplace Gates & Operational Limits
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Control client registration onboarding, freelancer applications, gig publishing gates, and storefront showcase quotas.
        </p>
      </div>

      <div className="space-y-6">
        {/* Toggle Switches */}
        <div className="space-y-4">
          {/* New User Registration */}
          <div className="flex items-start justify-between p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 gap-4">
            <div>
              <span className="font-bold text-slate-900 text-xs block">
                Enable Client Sign-Up & Registration
              </span>
              <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">
                When enabled, new prospective buyers can create client accounts and purchase gigs. If disabled, only existing accounts can log in.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input
                type="checkbox"
                checked={data.enableUserRegistration}
                onChange={(e) => onChange("enableUserRegistration", e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
            </label>
          </div>

          {/* Freelancer Registration */}
          <div className="flex items-start justify-between p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 gap-4">
            <div>
              <span className="font-bold text-slate-900 text-xs block">
                Enable Freelancer Seller Registration
              </span>
              <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">
                Allow new creative talent and engineers to apply as freelancers. Disabling this acts as an invite-only waitlist gate.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input
                type="checkbox"
                checked={data.enableFreelancerRegistration}
                onChange={(e) => onChange("enableFreelancerRegistration", e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
            </label>
          </div>

          {/* Gig Publishing */}
          <div className="flex items-start justify-between p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 gap-4">
            <div>
              <span className="font-bold text-slate-900 text-xs block">
                Enable New Gig Listing Submissions
              </span>
              <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">
                Permit freelancers to create and submit new service gigs to the admin moderation queue.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input
                type="checkbox"
                checked={data.enableGigPublishing}
                onChange={(e) => onChange("enableGigPublishing", e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
            </label>
          </div>
        </div>

        {/* Currency & Limits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {/* Default Currency */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-violet-600" />
              <span>Base Settlement Currency</span>
            </label>
            <select
              value={data.defaultCurrency || "USD"}
              onChange={(e) => onChange("defaultCurrency", e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 cursor-pointer"
            >
              {CURRENCIES_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Featured Gigs Limit */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-violet-600" />
              <span>Featured Gigs on Homepage</span>
            </label>
            <input
              type="number"
              min={4}
              max={48}
              value={data.featuredGigsLimit || 12}
              onChange={(e) => onChange("featuredGigsLimit", parseInt(e.target.value) || 12)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
          </div>

          {/* Maximum Portfolio Projects */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-violet-600" />
              <span>Max Projects per Portfolio</span>
            </label>
            <input
              type="number"
              min={3}
              max={30}
              value={data.maxPortfolioProjects || 10}
              onChange={(e) => onChange("maxPortfolioProjects", parseInt(e.target.value) || 10)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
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
          <span>{isSaving ? "Saving..." : "Save Marketplace Settings"}</span>
        </button>
      </div>
    </div>
  );
}
