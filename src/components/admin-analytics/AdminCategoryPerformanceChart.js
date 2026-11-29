"use client";

import { useState } from "react";
import { Layers, TrendingUp, DollarSign, ArrowUpRight } from "lucide-react";
import { CATEGORY_PERFORMANCE_DATA } from "./analyticsData";

export default function AdminCategoryPerformanceChart() {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const maxOrders = Math.max(...CATEGORY_PERFORMANCE_DATA.map((d) => d.orders), 100);
  const totalOrders = CATEGORY_PERFORMANCE_DATA.reduce((sum, d) => sum + d.orders, 0);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shadow-2xs">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline">
              Category Order Volume & GMV
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Total orders completed and gross revenue contribution across top marketplace categories.
          </p>
        </div>

        <span className="text-xs font-semibold text-slate-400 self-start sm:self-center">
          Sorted by Order Demand
        </span>
      </div>

      {/* Horizontal Category Bars */}
      <div className="space-y-4">
        {CATEGORY_PERFORMANCE_DATA.map((item) => {
          const isHovered = hoveredCategory === item.category;
          const barWidthPercent = (item.orders / maxOrders) * 100;

          return (
            <div
              key={item.category}
              onMouseEnter={() => setHoveredCategory(item.category)}
              onMouseLeave={() => setHoveredCategory(null)}
              className={`p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isHovered
                  ? "bg-slate-50 border-slate-300 shadow-2xs"
                  : "bg-white border-slate-100 hover:border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.hex }}
                  />
                  <span className="font-bold text-slate-900">
                    {item.category}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
                    • {item.gigsCount} active gigs
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold text-slate-500">
                    ${item.gmv.toLocaleString()} GMV
                  </span>
                  <span className="font-black text-slate-900 font-headline text-sm">
                    {item.orders} orders
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    {item.growth}
                  </span>
                </div>
              </div>

              {/* Bar Track */}
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${barWidthPercent}%`,
                    backgroundColor: item.hex,
                    opacity: isHovered ? 1 : 0.85,
                  }}
                />
              </div>

              {/* Sub-info on hover */}
              {isHovered && (
                <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500 animate-in fade-in duration-150">
                  <span>Marketplace Share: <strong>{item.share}%</strong></span>
                  <span>Average Order Value: <strong>${item.avgOrder.toFixed(2)}</strong></span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>Leading Sector: <strong>Web Development & AI Engineering</strong></span>
        <span className="text-violet-600 font-bold">42.2% of Total GMV</span>
      </div>
    </div>
  );
}
