"use client";

import { BarChart3, Star } from "lucide-react";
import { RATING_DISTRIBUTION } from "./adminReviewsData";

export default function AdminReviewsRatingDistribution({
  selectedRating,
  onSelectRating,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-violet-600" />
            <span>Marketplace Rating Distribution</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any star tier below to instantly filter reviews in the table.
          </p>
        </div>

        {selectedRating !== "all" && (
          <button
            type="button"
            onClick={() => onSelectRating("all")}
            className="text-xs font-bold text-violet-700 hover:text-violet-900 hover:underline cursor-pointer"
          >
            Show All Ratings
          </button>
        )}
      </div>

      {/* Progress Bars List */}
      <div className="space-y-3">
        {RATING_DISTRIBUTION.map((item) => {
          const isSelected = selectedRating === item.stars.toString();

          return (
            <div
              key={item.stars}
              onClick={() =>
                onSelectRating(
                  isSelected ? "all" : item.stars.toString()
                )
              }
              className={`flex items-center gap-3 p-2 rounded-xl transition cursor-pointer group ${
                isSelected
                  ? "bg-violet-50/80 ring-1 ring-violet-500/40"
                  : "hover:bg-slate-50"
              }`}
            >
              {/* Star Label */}
              <div className="flex items-center gap-1 w-20 text-xs font-bold text-slate-700 shrink-0">
                <span>{item.stars} Stars</span>
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              </div>

              {/* Progress Bar Container */}
              <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden relative">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.color} group-hover:brightness-95`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>

              {/* Count & Percentage */}
              <div className="w-28 text-right text-xs shrink-0 flex items-center justify-end gap-1.5 font-mono">
                <span className="font-bold text-slate-900">
                  {item.count.toLocaleString()}
                </span>
                <span className="text-slate-400 text-[11px]">
                  ({item.percentage}%)
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
