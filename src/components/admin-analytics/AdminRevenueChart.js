"use client";

import { useState } from "react";
import { LineChart, DollarSign, ArrowUpRight, Calendar, Sparkles } from "lucide-react";
import { REVENUE_CHART_SERIES } from "./analyticsData";

export default function AdminRevenueChart() {
  const [granularity, setGranularity] = useState("monthly"); // 'daily' | 'weekly' | 'monthly' | 'yearly'
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const series = REVENUE_CHART_SERIES[granularity] || REVENUE_CHART_SERIES.monthly;

  // Compute metrics
  const totalRevenue = series.reduce((sum, item) => sum + item.revenue, 0);
  const totalCommission = series.reduce((sum, item) => sum + item.commission, 0);
  const maxRevenue = Math.max(...series.map((d) => d.revenue), 1000);
  const avgRevenue = Math.round(totalRevenue / (series.length || 1));

  // Chart Dimensions
  const svgWidth = 800;
  const svgHeight = 280;
  const paddingX = 40;
  const paddingY = 30;
  const chartWidth = svgWidth - paddingX * 2;
  const chartHeight = svgHeight - paddingY * 2;

  // Calculate coordinates for points
  const points = series.map((item, index) => {
    const x = paddingX + (index / (series.length - 1)) * chartWidth;
    const y = paddingY + chartHeight - (item.revenue / maxRevenue) * chartHeight;
    return { x, y, item, index };
  });

  // Construct SVG Path
  const linePointsString = points.map((p) => `${p.x},${p.y}`).join(" ");

  // Construct Area Gradient Path
  const areaPointsString = `${paddingX},${paddingY + chartHeight} ${linePointsString} ${
    paddingX + chartWidth
  },${paddingY + chartHeight}`;

  const hoveredPoint = hoveredIndex !== null ? points[hoveredIndex] : null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs space-y-6">
      {/* Chart Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100 shadow-2xs">
              <LineChart className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline">
              Revenue Overview Over Time
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Historical gross transaction volume, marketplace commission (15%), and escrow payouts.
          </p>
        </div>

        {/* Granularity Switcher: Daily, Weekly, Monthly, Yearly */}
        <div className="flex items-center p-1 bg-slate-100/90 rounded-xl shrink-0 self-start sm:self-center">
          {["daily", "weekly", "monthly", "yearly"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setGranularity(tab);
                setHoveredIndex(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition cursor-pointer ${
                granularity === tab
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Mini Highlights Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 bg-slate-50/70 rounded-xl border border-slate-100">
          <span className="text-[11px] font-semibold text-slate-400 block">Total GMV</span>
          <span className="text-base sm:text-lg font-black text-slate-900 font-headline">
            ${totalRevenue.toLocaleString()}
          </span>
        </div>
        <div className="p-3 bg-violet-50/50 rounded-xl border border-violet-100/70">
          <span className="text-[11px] font-semibold text-violet-600 block">Marketplace Take (15%)</span>
          <span className="text-base sm:text-lg font-black text-violet-700 font-headline">
            ${totalCommission.toLocaleString()}
          </span>
        </div>
        <div className="p-3 bg-slate-50/70 rounded-xl border border-slate-100">
          <span className="text-[11px] font-semibold text-slate-400 block">Interval Average</span>
          <span className="text-base sm:text-lg font-black text-slate-900 font-headline">
            ${avgRevenue.toLocaleString()}
          </span>
        </div>
        <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/70">
          <span className="text-[11px] font-semibold text-emerald-600 block">Peak Volume</span>
          <span className="text-base sm:text-lg font-black text-emerald-700 font-headline">
            ${maxRevenue.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Interactive SVG Chart Container */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto overflow-visible select-none"
        >
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
              <stop offset="85%" stopColor="#7c3aed" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Gridlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((pct, idx) => {
            const y = paddingY + chartHeight * pct;
            const value = Math.round(maxRevenue * (1 - pct));
            return (
              <g key={idx}>
                <line
                  x1={paddingX}
                  y1={y}
                  x2={paddingX + chartWidth}
                  y2={y}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={paddingX - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  className="text-[10px] fill-slate-400 font-medium"
                >
                  ${value >= 1000 ? `${Math.round(value / 1000)}k` : value}
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <polygon points={areaPointsString} fill="url(#revenueGradient)" />

          {/* Line Stroke */}
          <polyline
            points={linePointsString}
            fill="none"
            stroke="#7c3aed"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points & X Axis Labels */}
          {points.map((pt) => {
            const isHovered = hoveredIndex === pt.index;

            return (
              <g key={pt.index}>
                {/* Vertical hover guide */}
                {isHovered && (
                  <line
                    x1={pt.x}
                    y1={paddingY}
                    x2={pt.x}
                    y2={paddingY + chartHeight}
                    stroke="#8b5cf6"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                )}

                {/* X axis text */}
                <text
                  x={pt.x}
                  y={paddingY + chartHeight + 18}
                  textAnchor="middle"
                  className={`text-[10px] font-medium transition ${
                    isHovered ? "fill-violet-700 font-bold" : "fill-slate-400"
                  }`}
                >
                  {pt.item.label}
                </text>

                {/* Visible Point */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 4}
                  className="fill-white stroke-violet-600 transition-all duration-150 cursor-pointer"
                  strokeWidth={isHovered ? "3.5" : "2.5"}
                  onMouseEnter={() => setHoveredIndex(pt.index)}
                  onTouchStart={() => setHoveredIndex(pt.index)}
                />

                {/* Invisible hit box for easier hovering */}
                <rect
                  x={pt.x - 20}
                  y={paddingY}
                  width="40"
                  height={chartHeight + 20}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(pt.index)}
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Tooltip */}
        {hoveredPoint && (
          <div
            className="absolute z-20 pointer-events-none bg-slate-900 text-white rounded-xl px-3 py-2 text-xs shadow-xl border border-slate-700/80 -translate-x-1/2 -translate-y-full mb-3"
            style={{
              left: `${(hoveredPoint.x / svgWidth) * 100}%`,
              top: `${(hoveredPoint.y / svgHeight) * 100}%`,
            }}
          >
            <div className="font-bold text-[11px] text-slate-300 pb-1 mb-1 border-b border-slate-700 flex items-center justify-between gap-3">
              <span>{hoveredPoint.item.label}</span>
              <span className="text-violet-400">{hoveredPoint.item.orders} Orders</span>
            </div>
            <div className="space-y-0.5 text-[11px]">
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Gross Revenue:</span>
                <span className="font-bold text-white">
                  ${hoveredPoint.item.revenue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Commission (15%):</span>
                <span className="font-bold text-violet-300">
                  ${hoveredPoint.item.commission.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Freelancer Payout:</span>
                <span className="font-bold text-emerald-400">
                  ${hoveredPoint.item.payouts.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 flex-wrap gap-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-violet-600 inline-block" />
            <span className="font-medium text-slate-700">Gross Platform Revenue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-violet-200 inline-block" />
            <span className="font-medium text-slate-500">15% Marketplace Cut</span>
          </div>
        </div>
        <span className="text-[11px] text-slate-400">
          Hover points to inspect commissions and payouts
        </span>
      </div>
    </div>
  );
}
