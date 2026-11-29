"use client";

import { useState } from "react";
import { DollarSign, ShieldCheck, CheckCircle2, AlertTriangle, RefreshCw, XCircle } from "lucide-react";
import { PAYMENT_DISTRIBUTION_DATA } from "./analyticsData";

export default function AdminPaymentDistributionChart() {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  const totalAmount = "$148,920.00";
  const totalCount = PAYMENT_DISTRIBUTION_DATA.reduce((sum, item) => sum + item.count, 0);

  // Calculate SVG Pie/Donut Slices
  const size = 200;
  const center = size / 2;
  const radius = 80;
  const innerRadius = 54;

  let cumulativeAngle = 0;

  const slices = PAYMENT_DISTRIBUTION_DATA.map((item) => {
    const angle = (item.percentage / 100) * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle += angle;

    // Convert polar to cartesian
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const x3 = center + innerRadius * Math.cos(endRad);
    const y3 = center + innerRadius * Math.sin(endRad);
    const x4 = center + innerRadius * Math.cos(startRad);
    const y4 = center + innerRadius * Math.sin(startRad);

    const largeArc = angle > 180 ? 1 : 0;

    const pathData = `
      M ${x1} ${y1}
      A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
      L ${x3} ${y3}
      A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}
      Z
    `;

    return { ...item, pathData, startAngle, endAngle };
  });

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-2xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shadow-2xs">
              <DollarSign className="w-4 h-4" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 font-headline">
              Payment & Settlement Distribution
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Status of all processed client payments, escrow reserves, and customer refunds.
          </p>
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" />
          Escrow Audited
        </span>
      </div>

      {/* Donut and Breakdown Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Donut Chart */}
        <div className="md:col-span-5 flex flex-col items-center justify-center relative">
          <div className="relative w-48 h-48 sm:w-52 sm:h-52">
            <svg
              viewBox={`0 0 ${size} ${size}`}
              className="w-full h-full transform select-none"
            >
              {slices.map((slice) => {
                const isHovered = hoveredSlice === slice.id;

                return (
                  <path
                    key={slice.id}
                    d={slice.pathData}
                    fill={slice.hex}
                    stroke="#ffffff"
                    strokeWidth="2"
                    className="transition-all duration-200 cursor-pointer"
                    style={{
                      transform: isHovered ? "scale(1.04)" : "scale(1)",
                      transformOrigin: `${center}px ${center}px`,
                      filter: isHovered ? "drop-shadow(0 4px 6px rgba(0,0,0,0.15))" : "none",
                    }}
                    onMouseEnter={() => setHoveredSlice(slice.id)}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                );
              })}
            </svg>

            {/* Inner Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Total Settled
              </span>
              <span className="text-base sm:text-lg font-black text-slate-900 font-headline">
                {totalAmount}
              </span>
              <span className="text-[10px] font-semibold text-slate-500">
                {totalCount} txns
              </span>
            </div>
          </div>
        </div>

        {/* Breakdown Legend Cards */}
        <div className="md:col-span-7 space-y-2.5">
          {PAYMENT_DISTRIBUTION_DATA.map((item) => {
            const isHovered = hoveredSlice === item.id;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredSlice(item.id)}
                onMouseLeave={() => setHoveredSlice(null)}
                className={`p-3 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isHovered
                    ? "bg-slate-50 border-slate-300 shadow-2xs"
                    : "bg-white border-slate-100 hover:border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: item.hex }}
                    />
                    <span className="font-bold text-slate-800">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-900 font-headline text-sm">
                      {item.amount}
                    </span>
                    <span className="text-xs font-bold text-slate-500 w-12 text-right">
                      {item.percentage}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>{item.description}</span>
                  <span className="font-medium text-slate-500">
                    {item.count} orders
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
