"use client";

import { useState, useRef, useEffect } from "react";
import {
  Briefcase,
  Camera,
  CheckCircle2,
  Code,
  Cpu,
  Edit3,
  Eye,
  Globe,
  Layers,
  MoreVertical,
  Music,
  Palette,
  PenTool,
  Power,
  Shield,
  Sparkles,
  Terminal,
  Trash2,
  TrendingUp,
  Video,
} from "lucide-react";

export function renderCategoryIcon(iconName, className = "w-5 h-5") {
  switch (iconName) {
    case "Code":
      return <Code className={className} />;
    case "Palette":
      return <Palette className={className} />;
    case "PenTool":
      return <PenTool className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    case "Video":
      return <Video className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Terminal":
      return <Terminal className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    case "Shield":
      return <Shield className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "Music":
      return <Music className={className} />;
    case "Camera":
      return <Camera className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    default:
      return <Layers className={className} />;
  }
}

export default function AdminCategoriesGrid({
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
      {categories.map((cat) => {
        const isDropdownOpen = openDropdownId === cat.id;
        const isActive = cat.status === "Active";

        return (
          <div
            key={cat.id}
            className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-violet-200 p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              {/* Header: Icon + Status + Dropdown */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-violet-500/20 group-hover:scale-105 transition-transform">
                  {renderCategoryIcon(cat.icon, "w-6 h-6")}
                </div>

                <div className="flex items-center gap-1.5 relative">
                  {/* Status Badge */}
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

                  {/* Dropdown Menu Trigger */}
                  <div ref={isDropdownOpen ? dropdownRef : null}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdownId(isDropdownOpen ? null : cat.id)
                      }
                      className="p-1 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                      title="Actions"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {/* Action Dropdown Menu */}
                    {isDropdownOpen && (
                      <div className="absolute right-0 mt-1 w-48 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-1.5 z-30 animate-in fade-in zoom-in-95 duration-150 text-left">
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
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-1 mb-3">
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className="font-headline font-bold text-slate-900 group-hover:text-violet-600 text-base sm:text-lg transition text-left cursor-pointer block leading-snug"
                >
                  {cat.name}
                </button>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Subcategories preview */}
              <div className="flex flex-wrap gap-1 mb-4">
                {cat.subcategories.slice(0, 2).map((sub) => (
                  <span
                    key={sub}
                    className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-semibold"
                  >
                    {sub}
                  </span>
                ))}
                {cat.subcategories.length > 2 && (
                  <span className="text-[10px] bg-violet-50 text-violet-700 px-1.5 py-0.5 rounded-md font-bold">
                    +{cat.subcategories.length - 2} more
                  </span>
                )}
              </div>
            </div>

            {/* Footer Metrics */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-extrabold text-slate-900">
                {cat.gigsCount.toLocaleString()}{" "}
                <span className="font-normal text-slate-500 text-[11px]">
                  {cat.gigsCount === 1 ? "gig" : "gigs"}
                </span>
              </span>
              <span className="text-[11px] text-slate-400">
                Created {cat.createdDate}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
