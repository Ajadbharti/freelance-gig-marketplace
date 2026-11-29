"use client";

import { useState } from "react";
import { TrendingUp, Plus, CheckCircle2, MessageSquare, Send } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function OrderWorkProgress({
  progress,
  updates = [],
  onAddUpdate,
}) {
  const { showToast } = useToast();
  const [newProgress, setNewProgress] = useState(progress);
  const [newUpdateText, setNewUpdateText] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);

  function handlePostUpdate(e) {
    e.preventDefault();
    if (!newUpdateText.trim()) return;

    onAddUpdate(newProgress, newUpdateText.trim());
    setNewUpdateText("");
    setIsFormOpen(false);
    showToast(`Progress update (${newProgress}%) posted to order timeline!`, "success");
  }

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Work Progress &amp; Milestone Logs
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Keep the client updated on milestone completion and engineering progress.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsFormOpen(!isFormOpen)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-violet-700 transition cursor-pointer shadow-2xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{isFormOpen ? "Close Form" : "Post Update"}</span>
        </button>
      </div>

      {/* Progress Bar & Metric */}
      <div className="p-4 rounded-2xl bg-violet-50/50 border border-violet-100 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-violet-600" />
            <span className="text-xs font-bold text-violet-950 font-sans">
              Overall Project Completion
            </span>
          </div>
          <span className="font-headline text-lg font-extrabold text-violet-700">
            {progress}%
          </span>
        </div>

        <div className="w-full h-3 rounded-full bg-slate-200/80 overflow-hidden">
          <div
            style={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full transition-all duration-500"
          />
        </div>

        <div className="flex justify-between text-[10px] text-slate-400 font-mono pt-1">
          <span>Sprint Kickoff (0%)</span>
          <span>Core Development (50%)</span>
          <span>Final Deliverables (100%)</span>
        </div>
      </div>

      {/* Post Update Form (Toggleable) */}
      {isFormOpen && (
        <form
          onSubmit={handlePostUpdate}
          className="p-4 sm:p-5 rounded-2xl border border-violet-200 bg-violet-50/30 space-y-4 animate-in fade-in duration-150"
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 font-sans">
                Update Completion Percentage
              </label>
              <span className="font-mono font-bold text-violet-700 text-xs">
                {newProgress}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={newProgress}
              onChange={(e) => setNewProgress(Number(e.target.value))}
              className="w-full accent-violet-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-800 font-sans block">
              Progress Note / Status Message to Client
            </label>
            <textarea
              rows={3}
              required
              value={newUpdateText}
              onChange={(e) => setNewUpdateText(e.target.value)}
              placeholder="e.g. Completed database integration and tested user auth on staging environment..."
              className="w-full p-3 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-violet-600"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Post Update</span>
            </button>
          </div>
        </form>
      )}

      {/* Previous Milestone Updates Feed */}
      <div className="space-y-3">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
          Previous Milestone Logs ({updates.length})
        </span>

        <div className="space-y-3">
          {updates.map((up) => (
            <div
              key={up.id}
              className="p-4 rounded-2xl border border-slate-100 bg-slate-50/60 space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-violet-700 font-mono">
                  {up.progress}% Completed
                </span>
                <span className="text-[11px] text-slate-400 font-mono">
                  {up.date}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
                {up.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
