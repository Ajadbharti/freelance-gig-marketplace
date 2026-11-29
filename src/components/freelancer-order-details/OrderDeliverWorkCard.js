"use client";

import { useState } from "react";
import { Send, UploadCloud, FileCheck, X, Link as LinkIcon, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function OrderDeliverWorkCard({
  orderId,
  clientName,
  onDeliverWork,
}) {
  const { showToast } = useToast();
  const [deliveryNote, setDeliveryNote] = useState(
    "Hi " +
      clientName.split(" ")[0] +
      ", I'm thrilled to deliver your full-stack SaaS build! All deliverables, Next.js source code, Prisma migrations, and documentation are attached."
  );
  const [stagingUrl, setStagingUrl] = useState("https://staging-northstar.devstudio.io");
  const [attachedFiles, setAttachedFiles] = useState([
    { name: "northstar_saas_v1.0_source.zip", size: "24.5 MB" },
    { name: "deployment_guide_readme.pdf", size: "1.2 MB" },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleRemoveFile(index) {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
    showToast("File removed from deliverable package.", "info");
  }

  function handleAddPresetFile() {
    if (attachedFiles.length >= 4) return;
    setAttachedFiles((prev) => [
      ...prev,
      {
        name: `supplemental_build_export_${prev.length + 1}.zip`,
        size: "8.1 MB",
      },
    ]);
  }

  function handleSubmitDelivery(e) {
    e.preventDefault();
    if (!deliveryNote.trim()) {
      showToast("Please include instructions or notes for the client.", "error");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onDeliverWork({
        deliveryNote,
        stagingUrl,
        files: attachedFiles,
      });
      showToast("Order delivered successfully to the client!", "success");
    }, 600);
  }

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center">
            <Send className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
              Deliver Completed Work
            </h3>
            <p className="font-sans text-xs text-slate-500">
              Transmit your final work package, staging preview, and documentation to {clientName}.
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl">
          Ready to Deliver
        </span>
      </div>

      <form onSubmit={handleSubmitDelivery} className="space-y-5">
        {/* Delivery Message Textarea */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-800 font-sans block">
            Delivery Message &amp; Overview
          </label>
          <textarea
            rows={4}
            required
            value={deliveryNote}
            onChange={(e) => setDeliveryNote(e.target.value)}
            placeholder="Summarize the deliverables, how to run the project, and thank the client..."
            className="w-full p-4 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-900 leading-relaxed focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-500/10"
          />
        </div>

        {/* Live Staging / Repo Link */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-800 font-sans block">
            Live Preview or Repository Link (Optional)
          </label>
          <div className="relative">
            <LinkIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="url"
              value={stagingUrl}
              onChange={(e) => setStagingUrl(e.target.value)}
              placeholder="https://..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600"
            />
          </div>
        </div>

        {/* Upload Deliverable Files Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-800 font-sans block">
              Deliverable Files ({attachedFiles.length})
            </label>
            <button
              type="button"
              onClick={handleAddPresetFile}
              className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
            >
              + Attach Another File
            </button>
          </div>

          {/* Files List Preview */}
          <div className="space-y-2">
            {attachedFiles.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <div className="h-8 w-8 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono font-bold text-slate-800 truncate">
                      {file.name}
                    </p>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {file.size} · Deliverable Package
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveFile(idx)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer shrink-0"
                  title="Remove File"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Approval Note Banner (Strict Requirement) */}
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
          <span className="font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-amber-700" />
            <span>Client Review Period &amp; Escrow Release:</span>
          </span>
          <p className="leading-relaxed">
            The client will have 3 days to inspect your delivered work and either approve the order or request revisions. If no action is taken within 3 days, escrow funds are automatically disbursed to your balance.
          </p>
        </div>

        {/* Submit Button */}
        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-sans text-xs sm:text-sm font-semibold shadow-md shadow-violet-500/20 active:scale-[0.99] transition cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? "Transmitting..." : "Submit Final Delivery"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
