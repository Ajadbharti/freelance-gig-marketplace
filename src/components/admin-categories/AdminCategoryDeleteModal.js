"use client";

import { AlertTriangle, Info, ShieldAlert, Trash2, X } from "lucide-react";
import { renderCategoryIcon } from "./AdminCategoriesGrid";

export default function AdminCategoryDeleteModal({
  isOpen,
  category,
  onClose,
  onConfirmDelete,
}) {
  if (!isOpen || !category) return null;

  const hasActiveGigs = category.gigsCount > 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-md border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-slate-50/80">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  hasActiveGigs
                    ? "bg-amber-100 text-amber-700"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                {hasActiveGigs ? (
                  <ShieldAlert className="w-4 h-4" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
              </div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 font-headline">
                {hasActiveGigs ? "Deletion Restricted" : "Delete Category"}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-4">
            {/* Category summary capsule */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-700 border border-violet-100 flex items-center justify-center shrink-0">
                {renderCategoryIcon(category.icon, "w-5 h-5")}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                  {category.name}
                </h4>
                <p className="text-[11px] text-slate-400 font-mono">
                  {category.id} • {category.gigsCount} published gigs
                </p>
              </div>
            </div>

            {hasActiveGigs ? (
              /* Case 1: Cannot delete because active gigs exist */
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-xs">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Cannot delete category with active gigs</span>
                  </div>
                  <p className="text-xs text-amber-800/90 leading-relaxed">
                    This category currently contains{" "}
                    <strong>{category.gigsCount.toLocaleString()} active gigs</strong>.
                    To preserve order history, prevent broken search links, and protect freelancer seller profiles, categories with active listings cannot be deleted.
                  </p>
                </div>

                <div className="flex items-start gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 text-xs">
                  <Info className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                  <span>
                    To remove this category, please reassign all its gigs to another category or mark this category as <strong>Inactive</strong> to hide it from public search.
                  </span>
                </div>
              </div>
            ) : (
              /* Case 2: 0 gigs - safe to delete */
              <div className="space-y-3">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Are you sure you want to permanently delete{" "}
                  <strong className="text-slate-900">{category.name}</strong>?
                </p>
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs leading-relaxed">
                  This category has <strong>0 gigs</strong> and will be permanently removed from the marketplace taxonomy. This action cannot be undone.
                </div>
              </div>
            )}
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/60">
            {hasActiveGigs ? (
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs cursor-pointer"
              >
                Understood
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onConfirmDelete(category.id);
                    onClose();
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-xs shadow-rose-500/20 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Confirm Delete</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
