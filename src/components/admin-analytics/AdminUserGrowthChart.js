"use client";

import { useState } from "react";
import { Users, UserCheck, Briefcase, ArrowUpRight } from "lucide-react";
import { USER_GROWTH_DATA } from "./analyticsData";

export default function AdminUserGrowthChart() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [showClients, setShowClients] = useState(true);
  const [showFreelancers, setShowFreelancers] = useState(true);

  const maxVal = Math.max(
    ...USER_GROWTH_DATA.map((d) => Math.max(d.clients, d.freelancers)),
    100
  );

  const svgWidth = 600;
  const svgHeight = 220;
  const paddingX = 40;
  const paddingY = 25;
  const chartWidth = svgWidth - paddingX * 2;
  const chartHeight = svgHeight - paddingY * 2;

  // Points for Clients
  const clientPoints = USER_GROWTH_DATA.map((d, i) => {
    const x = paddingX + (i / (USER_GROWTH_DATA.length - 1)) * chartWidth;
    const y = paddingY + chartHeight - (d.clients / maxVal) * chartHeight;
    return { x, y, val: d.clients, month: d.month };
  });

  // Points for Freelancers
  const freelancerPoints = USER_GROWTH_DATA.map((d, i) => {
    const x = paddingX + (i / (USER_GROWTH_DATA.length - 1)) * chartWidth;
    const y = paddingY + chartHeight - (d.freelancers / maxVal) * chartHeight;
    return { x, y, val: d.freelancers, month: d.month };
  });

  const clientPolyline = clientPoints.map((p) => `${p.x},${p.y}`).join(" ");
  const freelancerPolyline = freelancerPoints.map((p) => `${p.x},${p.y}`).join(" ");

  const totalClients = USER_GROWTH_DATA.reduce((sum, d) => sum + d.clients, 0);
  const totalFreelancers = USER_GROWTH_DATA.reduce((sum, d) => sum + d.freelancers, 0);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-100 shadow-2xs">
              <Users className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline">
              User Growth & Acquisition
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Monthly new registrations comparing buyer demand (Clients) and supply capacity (Freelancers).
          </p>
        </div>

        {/* Legend / Toggles */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowClients((prev) => !prev)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold transition cursor-pointer border ${
              showClients
                ? "bg-violet-50 text-violet-800 border-violet-200"
                : "bg-slate-50 text-slate-400 border-slate-200 opacity-60"
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-violet-600" />
            <span>Clients ({totalClients})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFreelancers((prev) => !prev)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold transition cursor-pointer border ${
              showFreelancers
                ? "bg-sky-50 text-sky-800 border-sky-200"
                : "bg-slate-50 text-slate-400 border-slate-200 opacity-60"
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            <span>Freelancers ({totalFreelancers})</span>
          </button>
        </div>
      </div>

      {/* SVG Chart */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto overflow-visible select-none"
        >
          {/* Gridlines */}
          {[0, 0.5, 1].map((pct, idx) => {
            const y = paddingY + chartHeight * pct;
            const val = Math.round(maxVal * (1 - pct));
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
                  +{val}
                </text>
              </g>
            );
          })}

          {/* Client Line */}
          {showClients && (
            <polyline
              points={clientPolyline}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Freelancer Line */}
          {showFreelancers && (
            <polyline
              points={freelancerPolyline}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Interactive Points */}
          {USER_GROWTH_DATA.map((d, i) => {
            const cp = clientPoints[i];
            const fp = freelancerPoints[i];
            const isHovered = hoveredIndex === i;

            return (
              <g key={d.month}>
                {isHovered && (
                  <line
                    x1={cp.x}
                    y1={paddingY}
                    x2={cp.x}
                    y2={paddingY + chartHeight}
                    stroke="#cbd5e1"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}

                <text
                  x={cp.x}
                  y={paddingY + chartHeight + 16}
                  textAnchor="middle"
                  className={`text-[10px] font-semibold transition ${
                    isHovered ? "fill-slate-900 font-black" : "fill-slate-400"
                  }`}
                >
                  {d.month}
                </text>

                {showClients && (
                  <circle
                    cx={cp.x}
                    cy={cp.y}
                    r={isHovered ? 5.5 : 3.5}
                    className="fill-white stroke-violet-600 transition"
                    strokeWidth={isHovered ? "3" : "2"}
                    onMouseEnter={() => setHoveredIndex(i)}
                  />
                )}

                {showFreelancers && (
                  <circle
                    cx={fp.x}
                    cy={fp.y}
                    r={isHovered ? 5.5 : 3.5}
                    className="fill-white stroke-sky-600 transition"
                    strokeWidth={isHovered ? "3" : "2"}
                    onMouseEnter={() => setHoveredIndex(i)}
                  />
                )}

                {/* Hit area */}
                <rect
                  x={cp.x - 20}
                  y={paddingY}
                  width="40"
                  height={chartHeight + 15}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(i)}
                />
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {hoveredIndex !== null && (
          <div
            className="absolute z-20 pointer-events-none bg-slate-900 text-white rounded-xl px-3 py-2 text-xs shadow-xl border border-slate-700/80 -translate-x-1/2 -translate-y-full mb-3"
            style={{
              left: `${(clientPoints[hoveredIndex].x / svgWidth) * 100}%`,
              top: `${(Math.min(clientPoints[hoveredIndex].y, freelancerPoints[hoveredIndex].y) / svgHeight) * 100}%`,
            }}
          >
            <div className="font-bold text-[11px] text-slate-300 pb-1 mb-1 border-b border-slate-700">
              {USER_GROWTH_DATA[hoveredIndex].month} Registrations
            </div>
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between gap-4">
                <span className="text-violet-300">New Clients:</span>
                <span className="font-bold text-white">
                  +{USER_GROWTH_DATA[hoveredIndex].clients}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-sky-300">New Freelancers:</span>
                <span className="font-bold text-white">
                  +{USER_GROWTH_DATA[hoveredIndex].freelancers}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-1 border-t border-slate-800">
                <span className="text-slate-400">Platform Total:</span>
                <span className="font-bold text-emerald-400">
                  {USER_GROWTH_DATA[hoveredIndex].cumulative}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span>Buyer-to-Seller Ratio: ~2.4 clients per active freelancer</span>
        <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
          Healthy Marketplace Balance
        </span>
      </div>
    </div>
  );
}
