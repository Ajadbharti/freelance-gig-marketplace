"use client";

import { ORDER_TABS } from "./ordersData";

export default function OrdersTabs({
  activeTab,
  onTabChange,
  counts = {},
}) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-slate-200/80">
      {ORDER_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const count = counts[tab.id] ?? 0;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`inline-flex items-center gap-2 px-4 py-3 border-b-2 font-headline text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
              isActive
                ? "border-violet-600 text-violet-700 bg-violet-50/40 rounded-t-xl"
                : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full transition ${
                isActive
                  ? "bg-violet-600 text-white"
                  : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
