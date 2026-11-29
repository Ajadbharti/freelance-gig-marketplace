"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  GraduationCap,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function ProfessionalDetailsSection({ initialData, onSave }) {
  const { showToast } = useToast();

  const [yearsOfExperience, setYearsOfExperience] = useState(
    initialData.yearsOfExperience || "7+ Years"
  );
  const [summary, setSummary] = useState(initialData.summary || "");
  const [employmentHistory, setEmploymentHistory] = useState(
    initialData.employmentHistory || []
  );
  const [education, setEducation] = useState(initialData.education || []);
  const [certifications, setCertifications] = useState(
    initialData.certifications || []
  );

  // New Employment State
  const [showAddEmp, setShowAddEmp] = useState(false);
  const [newEmpRole, setNewEmpRole] = useState("");
  const [newEmpCompany, setNewEmpCompany] = useState("");
  const [newEmpLocation, setNewEmpLocation] = useState("");
  const [newEmpStart, setNewEmpStart] = useState("");
  const [newEmpEnd, setNewEmpEnd] = useState("");
  const [newEmpDesc, setNewEmpDesc] = useState("");

  // New Education State
  const [showAddEdu, setShowAddEdu] = useState(false);
  const [newEduInst, setNewEduInst] = useState("");
  const [newEduDegree, setNewEduDegree] = useState("");
  const [newEduField, setNewEduField] = useState("");
  const [newEduYear, setNewEduYear] = useState("");

  // New Cert State
  const [showAddCert, setShowAddCert] = useState(false);
  const [newCertName, setNewCertName] = useState("");
  const [newCertIssuer, setNewCertIssuer] = useState("");
  const [newCertDate, setNewCertDate] = useState("");
  const [newCertId, setNewCertId] = useState("");

  // Employment actions
  function handleAddEmployment() {
    if (!newEmpRole.trim() || !newEmpCompany.trim()) {
      showToast("Please provide both role and company name", "error");
      return;
    }
    const item = {
      id: `emp-${Date.now()}`,
      role: newEmpRole.trim(),
      company: newEmpCompany.trim(),
      location: newEmpLocation.trim() || "Remote",
      startDate: newEmpStart.trim() || "2024",
      endDate: newEmpEnd.trim() || "Present",
      isCurrent: !newEmpEnd.trim() || newEmpEnd.toLowerCase() === "present",
      description: newEmpDesc.trim(),
    };
    setEmploymentHistory([item, ...employmentHistory]);
    setNewEmpRole("");
    setNewEmpCompany("");
    setNewEmpLocation("");
    setNewEmpStart("");
    setNewEmpEnd("");
    setNewEmpDesc("");
    setShowAddEmp(false);
    showToast("Added employment entry", "success");
  }

  function handleRemoveEmployment(id) {
    setEmploymentHistory(employmentHistory.filter((e) => e.id !== id));
    showToast("Removed employment entry", "info");
  }

  // Education actions
  function handleAddEducation() {
    if (!newEduInst.trim() || !newEduDegree.trim()) {
      showToast("Please provide institution and degree", "error");
      return;
    }
    const item = {
      id: `edu-${Date.now()}`,
      institution: newEduInst.trim(),
      degree: newEduDegree.trim(),
      fieldOfStudy: newEduField.trim() || "Computer Science",
      graduationYear: newEduYear.trim() || "2020",
    };
    setEducation([item, ...education]);
    setNewEduInst("");
    setNewEduDegree("");
    setNewEduField("");
    setNewEduYear("");
    setShowAddEdu(false);
    showToast("Added education entry", "success");
  }

  function handleRemoveEducation(id) {
    setEducation(education.filter((e) => e.id !== id));
    showToast("Removed education entry", "info");
  }

  // Certification actions
  function handleAddCertification() {
    if (!newCertName.trim() || !newCertIssuer.trim()) {
      showToast("Please provide certification name and issuer", "error");
      return;
    }
    const item = {
      id: `cert-${Date.now()}`,
      name: newCertName.trim(),
      issuer: newCertIssuer.trim(),
      issueDate: newCertDate.trim() || "2024",
      credentialId: newCertId.trim() || `CERT-${Math.floor(100000 + Math.random() * 900000)}`,
    };
    setCertifications([item, ...certifications]);
    setNewCertName("");
    setNewCertIssuer("");
    setNewCertDate("");
    setNewCertId("");
    setShowAddCert(false);
    showToast("Added certification entry", "success");
  }

  function handleRemoveCertification(id) {
    setCertifications(certifications.filter((c) => c.id !== id));
    showToast("Removed certification entry", "info");
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave({
      yearsOfExperience,
      summary: summary.trim(),
      employmentHistory,
      education,
      certifications,
    });
    showToast("Professional details saved successfully!", "success");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-8">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-900 font-headline">
          Professional Details
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Showcase your background, employment track record, verified degrees, and certifications.
        </p>
      </div>

      {/* Years of Experience & Executive Summary */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="space-y-1.5 sm:col-span-1">
            <label className="text-xs font-bold text-slate-700">Years of Experience</label>
            <select
              value={yearsOfExperience}
              onChange={(e) => setYearsOfExperience(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 transition cursor-pointer font-bold"
            >
              <option value="1-2 Years">1-2 Years</option>
              <option value="3-5 Years">3-5 Years</option>
              <option value="5-7 Years">5-7 Years</option>
              <option value="7+ Years">7+ Years</option>
              <option value="10+ Years">10+ Years</option>
            </select>
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-bold text-slate-700">Executive Technical Summary</label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g. Expertise in full stack TypeScript, Next.js 15, and AWS DevOps..."
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-3 focus:ring-violet-500/10 transition"
            />
          </div>
        </div>
      </div>

      {/* 1. Employment History */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-headline flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-violet-600" />
              <span>Employment History</span>
            </h3>
            <p className="text-xs text-slate-500">Add past engineering and leadership roles.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddEmp(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold transition cursor-pointer border border-violet-200/70"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Experience</span>
          </button>
        </div>

        {/* Add Employment Form Modal/Drawer */}
        {showAddEmp && (
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">New Employment Entry</h4>
              <button
                type="button"
                onClick={() => setShowAddEmp(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Role / Job Title *</label>
                <input
                  type="text"
                  value={newEmpRole}
                  onChange={(e) => setNewEmpRole(e.target.value)}
                  placeholder="e.g. Lead Full Stack Architect"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Company *</label>
                <input
                  type="text"
                  value={newEmpCompany}
                  onChange={(e) => setNewEmpCompany(e.target.value)}
                  placeholder="e.g. Stratos Cloud Inc."
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Start Date</label>
                <input
                  type="text"
                  value={newEmpStart}
                  onChange={(e) => setNewEmpStart(e.target.value)}
                  placeholder="e.g. Jan 2023"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">End Date</label>
                <input
                  type="text"
                  value={newEmpEnd}
                  onChange={(e) => setNewEmpEnd(e.target.value)}
                  placeholder="e.g. Present"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">Description / Key Achievements</label>
              <textarea
                rows={2}
                value={newEmpDesc}
                onChange={(e) => setNewEmpDesc(e.target.value)}
                placeholder="Key outcomes, technologies used, and business value delivered..."
                className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-violet-600"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddEmp(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddEmployment}
                className="px-4 py-1.5 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 shadow-2xs"
              >
                Add Position
              </button>
            </div>
          </div>
        )}

        {/* Existing Employment Items */}
        <div className="space-y-3">
          {employmentHistory.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900">{item.role}</h4>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs font-semibold text-violet-700">{item.company}</span>
                  {item.isCurrent && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200/60">
                      Current
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{item.startDate} – {item.endDate}</span>
                  <span>•</span>
                  <span>{item.location}</span>
                </div>
                {item.description && (
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    {item.description}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleRemoveEmployment(item.id)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer shrink-0"
                title="Remove entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Education */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-headline flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-violet-600" />
              <span>Education</span>
            </h3>
            <p className="text-xs text-slate-500">Degrees, colleges, and academic honors.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddEdu(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold transition cursor-pointer border border-violet-200/70"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Education</span>
          </button>
        </div>

        {/* Add Education Form */}
        {showAddEdu && (
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">New Education Entry</h4>
              <button
                type="button"
                onClick={() => setShowAddEdu(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Institution *</label>
                <input
                  type="text"
                  value={newEduInst}
                  onChange={(e) => setNewEduInst(e.target.value)}
                  placeholder="e.g. UC Berkeley"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Degree *</label>
                <input
                  type="text"
                  value={newEduDegree}
                  onChange={(e) => setNewEduDegree(e.target.value)}
                  placeholder="e.g. Bachelor of Science"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Field of Study</label>
                <input
                  type="text"
                  value={newEduField}
                  onChange={(e) => setNewEduField(e.target.value)}
                  placeholder="e.g. Computer Science"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Graduation Year</label>
                <input
                  type="text"
                  value={newEduYear}
                  onChange={(e) => setNewEduYear(e.target.value)}
                  placeholder="e.g. 2018"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddEdu(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddEducation}
                className="px-4 py-1.5 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 shadow-2xs"
              >
                Add Degree
              </button>
            </div>
          </div>
        )}

        {/* Existing Education Items */}
        <div className="space-y-3">
          {education.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex items-center justify-between gap-4"
            >
              <div>
                <h4 className="text-sm font-bold text-slate-900">{item.institution}</h4>
                <p className="text-xs text-slate-600">
                  {item.degree} in {item.fieldOfStudy} • Class of {item.graduationYear}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleRemoveEducation(item.id)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                title="Remove entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Certifications */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 font-headline flex items-center gap-2">
              <Award className="w-4 h-4 text-violet-600" />
              <span>Certifications & Licenses</span>
            </h3>
            <p className="text-xs text-slate-500">Verified platform and vendor credentials.</p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddCert(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-bold transition cursor-pointer border border-violet-200/70"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Certification</span>
          </button>
        </div>

        {/* Add Cert Form */}
        {showAddCert && (
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">New Certification Entry</h4>
              <button
                type="button"
                onClick={() => setShowAddCert(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Certification Name *</label>
                <input
                  type="text"
                  value={newCertName}
                  onChange={(e) => setNewCertName(e.target.value)}
                  placeholder="e.g. AWS Solutions Architect Professional"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Issuer *</label>
                <input
                  type="text"
                  value={newCertIssuer}
                  onChange={(e) => setNewCertIssuer(e.target.value)}
                  placeholder="e.g. Amazon Web Services"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Issue Date</label>
                <input
                  type="text"
                  value={newCertDate}
                  onChange={(e) => setNewCertDate(e.target.value)}
                  placeholder="e.g. Apr 2024"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">Credential ID</label>
                <input
                  type="text"
                  value={newCertId}
                  onChange={(e) => setNewCertId(e.target.value)}
                  placeholder="e.g. AWS-PSA-882914"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-violet-600"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddCert(false)}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddCertification}
                className="px-4 py-1.5 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 shadow-2xs"
              >
                Add Certification
              </button>
            </div>
          </div>
        )}

        {/* Existing Certifications */}
        <div className="space-y-3">
          {certifications.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 flex items-center justify-between gap-4"
            >
              <div>
                <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                <p className="text-xs text-slate-600">
                  {item.issuer} • Issued {item.issueDate}
                  {item.credentialId && <span className="font-mono text-slate-400 ml-2">ID: {item.credentialId}</span>}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleRemoveCertification(item.id)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                title="Remove certification"
              >
                <Trash2 className="w-4 h-4" />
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
