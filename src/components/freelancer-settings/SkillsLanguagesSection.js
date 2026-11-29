"use client";

import { useState } from "react";
import {
  Check,
  Code2,
  Globe,
  Languages,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function SkillsLanguagesSection({ initialData, onSave }) {
  const { showToast } = useToast();

  const maxSkills = initialData.maxSkills || 20;
  const [skills, setSkills] = useState(initialData.skills || []);
  const [skillInput, setSkillInput] = useState("");
  const [suggestedSkills, setSuggestedSkills] = useState(
    initialData.suggestedSkills || []
  );

  const [languages, setLanguages] = useState(initialData.languages || []);
  const [newLanguage, setNewLanguage] = useState("");
  const [newProficiency, setNewProficiency] = useState("Fluent");
  const [showAddLang, setShowAddLang] = useState(false);

  // Skill actions
  function handleAddSkill(name) {
    const s = (name || skillInput).trim();
    if (!s) return;
    if (skills.length >= maxSkills) {
      showToast(`Maximum ${maxSkills} skills reached`, "error");
      return;
    }
    if (skills.map((k) => k.toLowerCase()).includes(s.toLowerCase())) {
      showToast("Skill already added", "info");
      return;
    }
    setSkills([...skills, s]);
    setSkillInput("");
    setSuggestedSkills(suggestedSkills.filter((sk) => sk.toLowerCase() !== s.toLowerCase()));
    showToast(`Added ${s}`, "success");
  }

  function handleRemoveSkill(s) {
    setSkills(skills.filter((sk) => sk !== s));
  }

  // Language actions
  function handleAddLanguage() {
    if (!newLanguage.trim()) {
      showToast("Please enter a language name", "error");
      return;
    }
    const item = {
      id: `lang-${Date.now()}`,
      language: newLanguage.trim(),
      proficiency: newProficiency,
    };
    setLanguages([...languages, item]);
    setNewLanguage("");
    setShowAddLang(false);
    showToast("Added language", "success");
  }

  function handleRemoveLanguage(id) {
    setLanguages(languages.filter((l) => l.id !== id));
    showToast("Removed language", "info");
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave({
      skills,
      suggestedSkills,
      languages,
      maxSkills,
    });
    showToast("Skills & languages saved successfully!", "success");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-8">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-900 font-headline">
          Skills & Languages
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Match with relevant client projects and communicate in global marketplaces.
        </p>
      </div>

      {/* 1. Skills Management */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-headline flex items-center gap-2">
              <Code2 className="w-4 h-4 text-violet-600" />
              <span>Core Skills & Technologies</span>
            </h3>
            <p className="text-xs text-slate-500">
              Add up to {maxSkills} technical or design competencies.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold shrink-0 self-start sm:self-center">
            <span>{skills.length}</span>
            <span className="text-slate-400 font-normal">/ {maxSkills} maximum</span>
          </div>
        </div>

        {/* Search & Add Input */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddSkill();
              }
            }}
            placeholder="Type a skill and press Enter (e.g. Next.js, Kubernetes, Tailwind)..."
            className="flex-1 px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
          />
          <button
            type="button"
            onClick={() => handleAddSkill()}
            disabled={skills.length >= maxSkills || !skillInput.trim()}
            className="px-5 py-2.5 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed shrink-0"
          >
            Add Skill
          </button>
        </div>

        {/* Current Active Skills Badges */}
        <div className="p-4 rounded-2xl bg-slate-50/60 border border-slate-200/80 space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Selected Skills ({skills.length})
          </span>
          <div className="flex items-center gap-2 flex-wrap">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-violet-800 text-xs font-bold border border-violet-200/80 shadow-2xs group hover:border-violet-400 transition"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="text-slate-400 group-hover:text-rose-600 transition p-0.5"
                  title={`Remove ${skill}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Suggested Skills */}
        {suggestedSkills.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-violet-600" />
              <span>Suggested based on your role:</span>
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {suggestedSkills.map((sk) => (
                <button
                  key={sk}
                  type="button"
                  onClick={() => handleAddSkill(sk)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200/80 hover:border-violet-300 text-slate-600 hover:text-violet-700 text-xs font-medium transition cursor-pointer shadow-2xs"
                >
                  <Plus className="w-3 h-3 text-violet-500" />
                  <span>{sk}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. Languages Spoken */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-headline flex items-center gap-2">
              <Languages className="w-4 h-4 text-violet-600" />
              <span>Languages Spoken</span>
            </h3>
            <p className="text-xs text-slate-500">
              Indicate proficiency levels for international client collaborations.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddLang(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold transition cursor-pointer border border-violet-200/70"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Language</span>
          </button>
        </div>

        {/* Add Language Form */}
        {showAddLang && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 animate-in fade-in duration-200">
            <input
              type="text"
              value={newLanguage}
              onChange={(e) => setNewLanguage(e.target.value)}
              placeholder="Language (e.g. French, Japanese)..."
              className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-600"
            />
            <select
              value={newProficiency}
              onChange={(e) => setNewProficiency(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-600"
            >
              <option value="Native / Bilingual">Native / Bilingual</option>
              <option value="Fluent">Fluent</option>
              <option value="Conversational">Conversational</option>
              <option value="Basic">Basic</option>
            </select>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAddLang(false)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddLanguage}
                className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 shadow-2xs"
              >
                Add
              </button>
            </div>
          </div>
        )}

        {/* Existing Languages List */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {languages.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex items-center justify-between gap-2"
            >
              <div>
                <h4 className="text-xs font-bold text-slate-900">{item.language}</h4>
                <span className="text-[11px] text-violet-700 font-semibold">{item.proficiency}</span>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveLanguage(item.id)}
                className="p-1 rounded-lg text-slate-400 hover:text-rose-600 transition cursor-pointer"
                title="Remove language"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Form Buttons */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-sm transition cursor-pointer"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}
