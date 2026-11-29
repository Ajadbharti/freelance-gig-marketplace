"use client";

import {
  Calendar,
  Code2,
  Edit2,
  ExternalLink,
  Eye,
  Globe,
  MoreVertical,
  Trash2,
} from "lucide-react";
import { useState } from "react";

export default function FreelancerProjectCard({
  project,
  onViewProject,
  onEditProject,
  onDeleteProject,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isPublished = project.status === "Published";

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group">
      {/* Cover Image & Status Badge */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80" />

        {/* Status Pill on Top Left */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md shadow-2xs ${
              isPublished
                ? "bg-emerald-500/90 text-white border-emerald-400/30"
                : "bg-amber-500/90 text-white border-amber-400/30"
            }`}
          >
            {project.status}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-900/70 text-white border border-white/20 backdrop-blur-md">
            {project.category}
          </span>
        </div>

        {/* Options Menu on Top Right */}
        <div className="absolute top-3 right-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-8 h-8 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white backdrop-blur-md flex items-center justify-center transition cursor-pointer"
              title="Project actions"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 mt-1.5 w-36 bg-white border border-slate-200 rounded-xl shadow-lg z-30 py-1 text-xs divide-y divide-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onEditProject(project);
                    }}
                    className="w-full px-3 py-2 text-left text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <Edit2 className="w-3.5 h-3.5 text-slate-500" />
                    <span>Edit Project</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onDeleteProject(project.id);
                    }}
                    className="w-full px-3 py-2 text-left text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                    <span>Delete</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Bottom meta stats on image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-1 font-medium text-white/90">
            <Calendar className="w-3.5 h-3.5" />
            <span>{project.completionDate}</span>
          </div>

          {isPublished && (
            <div className="flex items-center gap-1 font-medium bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-xs">
              <Eye className="w-3.5 h-3.5 text-slate-200" />
              <span>{project.viewsCount.toLocaleString()} views</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 font-headline line-clamp-1 group-hover:text-violet-600 transition">
            {project.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Technologies / Skill Badges */}
        <div className="flex items-center gap-1.5 flex-wrap pt-1">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200/60"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-1.5 py-0.5 rounded-lg bg-slate-100 text-slate-500 text-[10px] font-bold">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {/* View Project button */}
          <button
            type="button"
            onClick={() => onViewProject(project)}
            className="flex-1 py-2 px-3 rounded-xl bg-violet-50 hover:bg-violet-100/80 text-violet-700 hover:text-violet-900 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer border border-violet-200/60"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Project</span>
          </button>

          {/* Quick Edit */}
          <button
            type="button"
            onClick={() => onEditProject(project)}
            className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer"
            title="Edit Project"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>

          {/* Quick Delete */}
          <button
            type="button"
            onClick={() => onDeleteProject(project.id)}
            className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition cursor-pointer"
            title="Delete Project"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
