"use client";

import {
  Briefcase,
  CheckCircle2,
  Clock,
  FileEdit,
  Layers,
  Sparkles,
} from "lucide-react";

export default function GigsStatsCards({ gigs = [] }) {
  const totalCount = gigs.length;
  const publishedCount = gigs.filter((g) => g.status === "Published").length;
  const pendingCount = gigs.filter((g) => g.status === "Pending Approval").length;
  const draftCount = gigs.filter((g) => g.status === "Draft").length;

  const stats = [
    {
      id: "total",
      label: "Total Gigs",
      value: totalCount,
      comparison: "+2 added this month",
      icon: Briefcase,
      color: "text-violet-600 bg-violet-50 border-violet-100",
      accent: "text-violet-700",
    },
    {
      id: "published",
      label: "Published Gigs",
      value: publishedCount,
      comparison: "Live & accepting orders",
      icon: CheckCircle2,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      accent: "text-emerald-700",
    },
    {
      id: "pending",
      label: "Pending Approval",
      value: pendingCount,
      comparison: pendingCount > 0 ? "Under compliance review" : "No pending reviews",
      icon: Clock,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      accent: "text-amber-800",
    },
    {
      id: "draft",
      label: "Draft Gigs",
      value: draftCount,
      comparison: "Unpublished in progress",
      icon: FileEdit,
      color: "text-slate-600 bg-slate-100 border-slate-200",
      accent: "text-slate-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {stats.map((card) => {
        const IconComponent = card.icon;

        return (
          <div
            key={card.id}
            className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-200 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl border shadow-2xs ${card.color}`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-sans">
                  {card.label}
                </p>
                <p className="font-headline text-2xl font-extrabold text-slate-900 tracking-tight">
                  {card.value}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 mt-2">
              <span className={`text-[11px] font-medium block truncate ${card.accent}`}>
                {card.comparison}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
