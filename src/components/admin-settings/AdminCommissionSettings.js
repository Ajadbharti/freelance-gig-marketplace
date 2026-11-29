"use client";

import { useState } from "react";
import { Percent, DollarSign, Calculator, HelpCircle, Save, RotateCcw, ArrowRight } from "lucide-react";

export default function AdminCommissionSettings({
  data,
  onChange,
  onSave,
  onReset,
  isSaving = false,
}) {
  const [testOrderValue, setTestOrderValue] = useState(100);

  // Live Earnings Calculation Preview
  const commissionPercent = Number(data.platformCommissionPercent) || 15;
  const minFee = Number(data.minPlatformFee) || 2.5;
  const clientFeePercent = Number(data.clientServiceFeePercent) || 3.0;
  const clientFlatFee = Number(data.clientFlatServiceFee) || 2.0;

  const rawCommission = (testOrderValue * commissionPercent) / 100;
  const platformCut = Math.max(rawCommission, minFee);
  const freelancerPayout = Math.max(testOrderValue - platformCut, 0);

  const clientServiceFee = (testOrderValue * clientFeePercent) / 100 + clientFlatFee;
  const totalChargedClient = testOrderValue + clientServiceFee;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
            <Percent className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            Commission, Service Fees & Split Economics
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Configure marketplace commission deduction from completed gigs, minimum processing fees, and client checkout service charges.
        </p>
      </div>

      <div className="space-y-6">
        {/* Fee Form Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Platform Commission % */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Platform Commission (%)
            </label>
            <div className="relative mt-2">
              <input
                type="number"
                min={0}
                max={50}
                step={0.5}
                value={data.platformCommissionPercent || 15}
                onChange={(e) =>
                  onChange("platformCommissionPercent", parseFloat(e.target.value) || 0)
                }
                className="w-full text-sm font-black bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
              />
              <span className="absolute right-3 top-2.5 text-xs font-bold text-slate-400">
                %
              </span>
            </div>
            <span className="text-[10px] text-slate-400 mt-1.5 block">
              Deducted from freelancer earnings
            </span>
          </div>

          {/* Minimum Platform Fee */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Minimum Platform Fee ($)
            </label>
            <div className="relative mt-2">
              <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-400">
                $
              </span>
              <input
                type="number"
                min={0}
                max={50}
                step={0.25}
                value={data.minPlatformFee || 2.5}
                onChange={(e) =>
                  onChange("minPlatformFee", parseFloat(e.target.value) || 0)
                }
                className="w-full text-sm font-black bg-white border border-slate-200 rounded-xl pl-7 pr-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
              />
            </div>
            <span className="text-[10px] text-slate-400 mt-1.5 block">
              Floor fee on micro-orders
            </span>
          </div>

          {/* Client Service Fee % */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Client Service Fee (%)
            </label>
            <div className="relative mt-2">
              <input
                type="number"
                min={0}
                max={20}
                step={0.5}
                value={data.clientServiceFeePercent || 3.0}
                onChange={(e) =>
                  onChange("clientServiceFeePercent", parseFloat(e.target.value) || 0)
                }
                className="w-full text-sm font-black bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
              />
              <span className="absolute right-3 top-2.5 text-xs font-bold text-slate-400">
                %
              </span>
            </div>
            <span className="text-[10px] text-slate-400 mt-1.5 block">
              Added at client checkout
            </span>
          </div>

          {/* Client Flat Service Fee */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Client Flat Handling Fee ($)
            </label>
            <div className="relative mt-2">
              <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-400">
                $
              </span>
              <input
                type="number"
                min={0}
                max={20}
                step={0.5}
                value={data.clientFlatServiceFee || 2.0}
                onChange={(e) =>
                  onChange("clientFlatServiceFee", parseFloat(e.target.value) || 0)
                }
                className="w-full text-sm font-black bg-white border border-slate-200 rounded-xl pl-7 pr-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
              />
            </div>
            <span className="text-[10px] text-slate-400 mt-1.5 block">
              Flat payment processing charge
            </span>
          </div>
        </div>

        {/* Live Interactive Earnings Calculation Preview */}
        <div className="p-5 rounded-3xl bg-gradient-to-r from-violet-50/70 via-indigo-50/50 to-slate-50 border border-violet-200/80 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-violet-600 text-white flex items-center justify-center shadow-2xs">
                <Calculator className="w-3.5 h-3.5" />
              </div>
              <span className="font-bold text-slate-900 text-xs font-headline">
                Live Earnings Calculation Simulator
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-600">Test Order:</span>
              <div className="relative w-28">
                <span className="absolute left-2.5 top-1.5 text-xs font-bold text-slate-400">
                  $
                </span>
                <input
                  type="number"
                  min={5}
                  max={5000}
                  value={testOrderValue}
                  onChange={(e) => setTestOrderValue(Math.max(1, parseFloat(e.target.value) || 1))}
                  className="w-full text-xs font-bold bg-white border border-slate-200 rounded-lg pl-6 pr-2 py-1 text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                />
              </div>
            </div>
          </div>

          {/* Breakdown Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/80 p-3 rounded-2xl border border-violet-100">
              <span className="text-[10px] font-semibold text-slate-400 block">Gig Base Price</span>
              <span className="text-base font-black text-slate-900 font-headline">
                ${testOrderValue.toFixed(2)}
              </span>
            </div>

            <div className="bg-white/80 p-3 rounded-2xl border border-violet-100">
              <span className="text-[10px] font-semibold text-slate-400 block">Client Charged (+{clientFeePercent}% + ${clientFlatFee})</span>
              <span className="text-base font-black text-slate-900 font-headline">
                ${totalChargedClient.toFixed(2)}
              </span>
            </div>

            <div className="bg-white/80 p-3 rounded-2xl border border-violet-100">
              <span className="text-[10px] font-semibold text-violet-600 block">Platform Retained ({commissionPercent}%)</span>
              <span className="text-base font-black text-violet-700 font-headline">
                ${platformCut.toFixed(2)}
              </span>
            </div>

            <div className="bg-emerald-50/80 p-3 rounded-2xl border border-emerald-200">
              <span className="text-[10px] font-semibold text-emerald-700 block">Net Freelancer Payout</span>
              <span className="text-base font-black text-emerald-800 font-headline">
                ${freelancerPayout.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Clear Explanation Callout */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-3">
          <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-slate-800 block">
              Marketplace Settlement Mechanics & Escrow Rules:
            </span>
            <p className="text-[11px] leading-relaxed">
              When a client places an order, the gross amount (Gig Subtotal + Client Service Fee) is immediately authorized and deposited into GigMarket Escrow. Platform commission is realized only upon final client acceptance or automatic completion. In the event of a mutual cancellation or refund, the gig base amount is refunded back to the client while the non-refundable gateway processing fee may be retained according to terms.
            </p>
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
          <span>{isSaving ? "Saving..." : "Save Commission & Fees"}</span>
        </button>
      </div>
    </div>
  );
}
