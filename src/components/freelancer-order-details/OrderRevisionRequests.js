"use client";

import { useState } from "react";
import { AlertCircle, Clock, FileCheck, Send, UploadCloud, X, CheckCircle2, RotateCcw } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function OrderRevisionRequests({
  revision,
  onSubmitRevision,
}) {
  const { showToast } = useToast();
  const [revisedNote, setRevisedNote] = useState(
    "I have addressed all the requested modifications: adjusted dark mode particle shader lighting to hex #8B5CF6 and resolved mobile navbar overflow on iOS devices."
  );
  const [revisedFiles, setRevisedFiles] = useState([
    { name: "northstar_saas_v1.1_revised.zip", size: "24.6 MB" },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleRemoveFile(idx) {
    setRevisedFiles((prev) => prev.filter((_, i) => i !== idx));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitRevision({
        revisedNote,
        files: revisedFiles,
      });
      showToast("Revised delivery submitted to the client!", "success");
    }, 500);
  }

  return (
    <div className="rounded-3xl border border-orange-200 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-orange-100">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-2xl bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center">
            <RotateCcw className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
              Revision Request Received
            </h3>
            <p className="font-sans text-xs text-slate-500">
              Client requested adjustments on {revision.requestDate}.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-50 text-orange-800 border border-orange-200">
          <Clock className="w-3 h-3 text-orange-600" />
          <span>Revision 1 of 2</span>
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Client Revision Instructions */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange-950 font-sans block">
            Client&apos;s Revision Instructions
          </span>
          <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200/80 text-xs sm:text-sm text-slate-800 leading-relaxed font-sans">
            {revision.instructions}
          </div>
        </div>

        {/* Previous Delivery Info */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
            Previous Delivery Information
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
            <span>Delivered on: {revision.previousDelivery.date}</span>
            <span className="font-mono text-slate-700">
              Package: {revision.previousDelivery.file}
            </span>
          </div>
        </div>

        {/* Revised Notes Field */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-800 font-sans block">
            Notes on Changes Made
          </label>
          <textarea
            rows={3}
            required
            value={revisedNote}
            onChange={(e) => setRevisedNote(e.target.value)}
            className="w-full p-3.5 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600"
          />
        </div>

        {/* Upload Revised Files */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-800 font-sans block">
            Upload Revised Files ({revisedFiles.length})
          </label>

          <div className="space-y-2">
            {revisedFiles.map((f, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs"
              >
                <div className="flex items-center gap-2.5 font-mono text-slate-800">
                  <FileCheck className="w-4 h-4 text-violet-600" />
                  <span>{f.name}</span>
                  <span className="text-slate-400 text-[10px]">({f.size})</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveFile(i)}
                  className="p-1 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Revised Delivery Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-sans text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? "Submitting..." : "Submit Revised Delivery"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
