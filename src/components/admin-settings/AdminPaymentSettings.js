"use client";

import { DollarSign, ShieldCheck, CheckCircle2, AlertTriangle, Layers, Save, RotateCcw, Sparkles } from "lucide-react";

export default function AdminPaymentSettings({
  data,
  onChange,
  onSave,
  onReset,
  isSaving = false,
}) {
  function handleToggleMethod(methodId) {
    const updated = (data.supportedDemoMethods || []).map((m) =>
      m.id === methodId ? { ...m, enabled: !m.enabled } : m
    );
    onChange("supportedDemoMethods", updated);
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs space-y-7">
      {/* Section Title */}
      <div className="border-b border-slate-100 pb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
            <DollarSign className="w-4 h-4" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-headline">
            Payment Sandbox, Escrow Terms & Gateway Integrations
          </h2>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Configure simulated sandbox payment rules, escrow holding clearance periods, and view planned gateway connectors.
        </p>
      </div>

      <div className="space-y-6">
        {/* Prominent Demo Mode Indicator Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-violet-50 via-indigo-50/70 to-slate-50 border border-violet-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0 shadow-xs shadow-violet-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-sm font-headline">
                  Simulated Payment Engine
                </span>
                <span className="bg-violet-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                  Sandbox Active
                </span>
              </div>
              <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">
                All checkout flows, refunds, and freelancer earnings are processed in sandbox simulation mode. No real bank accounts or credit cards are charged.
              </p>
            </div>
          </div>

          <span className="text-[11px] font-bold text-violet-800 bg-white/90 border border-violet-200 px-3 py-1.5 rounded-xl shrink-0 shadow-2xs">
            Simulation Status: 100% Isolated
          </span>
        </div>

        {/* Escrow Clearance Periods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Standard Escrow Hold Duration */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Standard Seller Escrow Clearance (Days)
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={data.escrowHoldDaysStandard || 14}
              onChange={(e) =>
                onChange("escrowHoldDaysStandard", parseInt(e.target.value) || 14)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Waiting period before funds become withdrawable for standard freelancers.
            </span>
          </div>

          {/* Top Rated Escrow Hold Duration */}
          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Top Rated Seller Expedited Clearance (Days)
            </label>
            <input
              type="number"
              min={1}
              max={14}
              value={data.escrowHoldDaysTopRated || 7}
              onChange={(e) =>
                onChange("escrowHoldDaysTopRated", parseInt(e.target.value) || 7)
              }
              className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
            />
            <span className="text-[11px] text-slate-400 mt-1.5 block">
              Fast-track payout privilege for verified Top Rated Plus talent.
            </span>
          </div>
        </div>

        {/* Supported Demo Payment Methods */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-2">
            Supported Checkout Demo Payment Methods
          </label>
          <div className="space-y-2.5">
            {(data.supportedDemoMethods || []).map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50/60 border border-slate-200/80"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-violet-600" />
                  <span className="text-xs font-bold text-slate-800">
                    {method.label}
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={method.enabled}
                    onChange={() => handleToggleMethod(method.id)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-600"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Future Payment Gateway Integration Roadmap */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-bold text-slate-800">
              Future Production Gateway Connectors (Roadmap)
            </label>
            <span className="text-[11px] font-semibold text-slate-400">
              Production Deployment Targets
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(data.gateways || []).map((gw) => (
              <div
                key={gw.id}
                className="p-4 rounded-2xl bg-slate-50/50 border border-slate-200/80 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 font-headline">
                    {gw.name}
                  </span>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 border border-violet-200">
                    {gw.tag}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {gw.description}
                </p>
                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                  <span>Status:</span>
                  <span className="font-bold text-slate-700">{gw.status}</span>
                </div>
              </div>
            ))}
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
          <span>{isSaving ? "Saving..." : "Save Payment Settings"}</span>
        </button>
      </div>
    </div>
  );
}
