"use client";

import { useState, useRef, useEffect } from "react";
import {
  Edit3,
  Eye,
  Layers,
  MoreVertical,
  Power,
  Trash2,
} from "lucide-react";
import { renderCategoryIcon } from "./AdminCategoriesGrid";

export default function AdminCategoriesTable({
  categories,
  onSelectCategory,
  onEditCategory,
  onToggleStatus,
  onDeleteCategory,
}) {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          {/* Table Header */}
          <thead className="bg-slate-50/80 border-b border-slate-200/90 text-[11px] font-bold text-slate-600 uppercase tracking-wider select-none">
            <tr>
              <th className="py-3.5 px-4 sm:px-6">Category</th>
              <th className="py-3.5 px-4">Description</th>
              <th className="py-3.5 px-3 text-center">Subcategories</th>
              <th className="py-3.5 px-3 text-center">Total Gigs</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Created Date</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {categories.map((cat) => {
              const isDropdownOpen = openDropdownId === cat.id;
              const isActive = cat.status === "Active";

              return (
                <tr
                  key={cat.id}
                  className="hover:bg-slate-50/80 transition-colors duration-150 group"
                >
                  {/* 1. Category */}
                  <td className="py-3.5 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-violet-50 text-violet-700 border border-violet-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        {renderCategoryIcon(cat.icon, "w-5 h-5")}
                      </div>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onSelectCategory(cat)}
                          className="font-bold text-slate-900 hover:text-violet-600 transition truncate text-xs sm:text-sm text-left cursor-pointer block"
                        >
                          {cat.name}
                        </button>
                        <span className="font-mono text-[10px] text-slate-400">
                          {cat.id} • /{cat.slug}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* 2. Description */}
                  <td className="py-3.5 px-4 max-w-sm">
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {cat.description}
                    </p>
                  </td>

                  {/* 3. Subcategories */}
                  <td className="py-3.5 px-3 text-center">
                    <span className="inline-block px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs">
                      {cat.subcategories.length}
                    </span>
                  </td>

                  {/* 4. Total Gigs */}
                  <td className="py-3.5 px-3 text-center">
                    <span className="font-black text-slate-900 text-xs sm:text-sm">
                      {cat.gigsCount.toLocaleString()}
                    </span>
                  </td>

                  {/* 5. Status */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                          : "bg-slate-100 text-slate-500 border border-slate-200"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />
                      {cat.status}
                    </span>
                  </td>

                  {/* 6. Created Date */}
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    {cat.createdDate}
                  </td>

                  {/* 7. Actions */}
                  <td className="py-3.5 px-4 text-right relative">
                    <div className="inline-block text-left" ref={isDropdownOpen ? dropdownRef : null}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdownId(isDropdownOpen ? null : cat.id)
                        }
                        className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                        title="Actions"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {isDropdownOpen && (
                        <div className="absolute right-4 mt-1 w-48 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150 text-left">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onSelectCategory(cat);
                            }}
                            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-400" />
                            <span>View Category</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onEditCategory(cat);
                            }}
                            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 font-semibold cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                            <span>Edit Category</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onToggleStatus(cat);
                            }}
                            className={`w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                              isActive
                                ? "text-amber-700 hover:bg-amber-50"
                                : "text-emerald-700 hover:bg-emerald-50"
                            }`}
                          >
                            <Power className="w-3.5 h-3.5" />
                            <span>{isActive ? "Deactivate" : "Activate"}</span>
                          </button>

                          <div className="h-px bg-slate-100 my-1" />

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownId(null);
                              onDeleteCategory(cat);
                            }}
                            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-rose-700 hover:bg-rose-50 font-semibold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                            <span>Delete Category</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
