"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function FreelancerReviewsPagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
}) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 pb-2 text-xs">
      {/* Result Counter */}
      <span className="text-slate-500 font-medium">
        Showing <strong className="text-slate-900 font-bold">{startItem}</strong> -{" "}
        <strong className="text-slate-900 font-bold">{endItem}</strong> of{" "}
        <strong className="text-slate-900 font-bold">{totalItems}</strong> reviews
      </span>

      {/* Page Navigation Controls */}
      <div className="flex items-center gap-1.5">
        {/* Previous Button */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`p-2 rounded-xl border flex items-center justify-center transition cursor-pointer ${
            currentPage === 1
              ? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed"
              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-2xs"
          }`}
          title="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Page Numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`w-9 h-9 rounded-xl font-bold text-xs transition cursor-pointer ${
              page === currentPage
                ? "bg-violet-600 text-white shadow-2xs"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next Button */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`p-2 rounded-xl border flex items-center justify-center transition cursor-pointer ${
            currentPage === totalPages
              ? "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed"
              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 shadow-2xs"
          }`}
          title="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
