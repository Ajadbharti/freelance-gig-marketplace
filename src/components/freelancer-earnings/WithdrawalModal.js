"use client";

import { useState } from "react";
import { Download, Building2, X, AlertCircle, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function WithdrawalModal({
  isOpen,
  onClose,
  availableBalance = 3240,
  onConfirmWithdrawal,
}) {
  const { showToast } = useToast();
  const [amount, setAmount] = useState(availableBalance);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (amount <= 0 || amount > availableBalance) {
      showToast("Please enter an amount between $50.00 and your available balance.", "error");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onConfirmWithdrawal(Number(amount));
      onClose();
      showToast(
        `Simulated transfer of $${Number(amount).toLocaleString("en-US", {
          minimumFractionDigits: 2,
        })} initiated to Chase Bank (····4921)!`,
        "success"
      );
    }, 600);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden p-6 space-y-5 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center">
            <Download className="w-6 h-6" />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <h3 className="font-headline text-lg font-bold text-slate-900">
            Withdraw Funds to Bank Account
          </h3>
          <p className="text-xs text-slate-500 font-sans">
            Transfer your available earnings to your verified payout method.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Amount input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 font-sans">
                Withdrawal Amount (USD)
              </label>
              <span className="text-xs font-mono font-semibold text-slate-500">
                Max: ${availableBalance.toFixed(2)}
              </span>
            </div>

            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-headline font-extrabold text-slate-400">
                $
              </span>
              <input
                type="number"
                min="50"
                max={availableBalance}
                step="1"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full pl-8 pr-16 py-3 rounded-2xl border border-slate-200 text-sm font-headline font-extrabold text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10"
              />
              <button
                type="button"
                onClick={() => setAmount(availableBalance)}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer"
              >
                Max
              </button>
            </div>
          </div>

          {/* Linked Bank Card */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-violet-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Chase Bank ACH ····4921
                </p>
                <span className="text-[10px] text-slate-400 font-sans">
                  Instant ACH Direct Deposit
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold text-emerald-700 font-mono">
              Fee: $0.00
            </span>
          </div>

          {/* Sandbox Simulated Disclosure */}
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-snug">
              <span className="font-bold">Sandbox Demonstration:</span> Payouts and bank deposits are simulated for this marketplace reference application.
            </p>
          </div>

          {/* Buttons */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isProcessing}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{isProcessing ? "Processing..." : "Confirm Withdrawal"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
