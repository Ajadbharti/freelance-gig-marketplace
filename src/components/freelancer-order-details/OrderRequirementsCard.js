"use client";

import { FileText, ExternalLink, Download, CheckCircle2, Link2, Calendar } from "lucide-react";

export default function OrderRequirementsCard({ requirements }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-headline text-base sm:text-lg font-bold text-slate-900">
            Client Requirements &amp; Scope
          </h3>
          <p className="font-sans text-xs text-slate-500 mt-0.5">
            Submitted by client on {requirements.submissionDate}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-violet-50 text-violet-700 border border-violet-200">
          <CheckCircle2 className="w-3.5 h-3.5 text-violet-500" />
          <span>Requirements Approved</span>
        </span>
      </div>

      <div className="space-y-5">
        {/* Project Description */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
            Project Description
          </span>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
            {requirements.description}
          </p>
        </div>

        {/* Client Instructions */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block">
            Specific Client Instructions
          </span>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
            {requirements.instructions}
          </p>
        </div>

        {/* Reference Links & Reference Files Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Reference Links */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block flex items-center gap-1">
              <Link2 className="w-3 h-3 text-slate-400" />
              <span>Reference Links</span>
            </span>

            <div className="space-y-2">
              {requirements.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/40 text-xs font-semibold text-slate-800 transition group"
                >
                  <span className="group-hover:text-violet-700 transition">
                    {link.label}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-violet-600 transition" />
                </a>
              ))}
            </div>
          </div>

          {/* Uploaded Reference Files */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-sans block flex items-center gap-1">
              <FileText className="w-3 h-3 text-slate-400" />
              <span>Uploaded Reference Files ({requirements.files.length})</span>
            </span>

            <div className="space-y-2">
              {requirements.files.map((file, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <FileText className="w-4 h-4 text-violet-600 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 truncate font-mono text-xs">
                        {file.name}
                      </p>
                      <span className="text-[10px] text-slate-400">
                        {file.size} · {file.type}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="p-1.5 text-slate-400 hover:text-violet-700 hover:bg-violet-50 rounded-lg transition cursor-pointer shrink-0"
                    title="Download File"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
