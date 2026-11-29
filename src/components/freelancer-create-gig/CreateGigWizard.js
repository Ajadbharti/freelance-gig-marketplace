"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Save,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import StepProgress from "./StepProgress";
import Step1Overview from "./Step1Overview";
import Step2Pricing from "./Step2Pricing";
import Step3Description from "./Step3Description";
import Step4Gallery from "./Step4Gallery";
import Step5Publish from "./Step5Publish";
import SubmitConfirmModal from "./SubmitConfirmModal";
import GigPreviewFullModal from "./GigPreviewFullModal";
import SubmissionSuccessView from "./SubmissionSuccessView";
import { DEFAULT_INITIAL_STATE } from "./createGigData";
import { useToast } from "@/components/ui/ToastProvider";
import { useAuth } from "@/context/AuthContext";

export default function CreateGigWizard() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Current Step (1 - 5)
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);

  // Form State
  const [formData, setFormData] = useState(DEFAULT_INITIAL_STATE);
  const [errors, setErrors] = useState({});

  // Auto-save & Status
  const [lastSavedTime, setLastSavedTime] = useState("Just now");
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  // Modals
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);

  // Form field update helpers
  function updateFormData(fields) {
    setFormData((prev) => ({
      ...prev,
      ...fields,
    }));
    setLastSavedTime("Just now");
  }

  // Validate step before advancing
  function validateStep(stepId) {
    const errs = {};

    if (stepId === 1) {
      if (!formData.title || formData.title.trim().length < 10) {
        errs.title = "Title must be at least 10 characters long.";
      }
      if (!formData.category) {
        errs.category = "Please select a category.";
      }
      if (!formData.searchTags || formData.searchTags.length === 0) {
        errs.searchTags = "Please add at least one search tag.";
      }
      if (!formData.shortDescription || formData.shortDescription.trim().length < 20) {
        errs.shortDescription = "Please provide a short description (min 20 characters).";
      }
    }

    if (stepId === 2) {
      if (!formData.packages.basic.price || formData.packages.basic.price <= 0) {
        errs.price = "Basic package price must be greater than $0.";
      }
    }

    if (stepId === 3) {
      if (!formData.detailedDescription || formData.detailedDescription.trim().length < 50) {
        errs.detailedDescription = "Description must be at least 50 characters long.";
      }
    }

    if (stepId === 4) {
      if (!formData.gallery.coverImage) {
        errs.coverImage = "A primary gig cover image is required.";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  // Navigation handlers
  function handleNext() {
    if (validateStep(currentStep)) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps((prev) => [...prev, currentStep]);
      }
      setCurrentStep((prev) => Math.min(prev + 1, 5));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      showToast("Please complete the required fields on this step.", "error");
    }
  }

  function handlePrev() {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleStepClick(stepId) {
    // Allow jumping back or to next if validated
    if (stepId < currentStep) {
      setCurrentStep(stepId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (stepId === currentStep + 1) {
      if (validateStep(currentStep)) {
        if (!completedSteps.includes(currentStep)) {
          setCompletedSteps((prev) => [...prev, currentStep]);
        }
        setCurrentStep(stepId);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        showToast("Please finish the current step first.", "error");
      }
    }
  }

  // Save Draft Action
  function handleSaveDraft() {
    setIsSavingDraft(true);
    setTimeout(() => {
      setIsSavingDraft(false);
      setLastSavedTime(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
      showToast("Draft saved successfully to your account!", "success");
    }, 400);
  }

  // Confirm Submit Action
  async function handleFinalSubmit() {
    setIsSubmitting(true);
    try {
      const payload = {
        title: formData.title,
        category: formData.category,
        subcategory: formData.subcategory,
        serviceType: formData.serviceType,
        shortDescription: formData.shortDescription,
        description: formData.detailedDescription || formData.shortDescription,
        detailedDescription: formData.detailedDescription,
        price: Number(formData.packages?.basic?.price) || 25,
        deliveryDays: parseInt(formData.packages?.basic?.deliveryTime, 10) || 3,
        revisions: parseInt(formData.packages?.basic?.revisions, 10) || 2,
        packages: formData.packages,
        tags: formData.searchTags || [],
        skills: formData.searchTags || [],
        image: formData.gallery?.coverImage || "",
        coverImage: formData.gallery?.coverImage || "",
        freelancerId: user?.id,
        freelancerName: user?.name,
        freelancerEmail: user?.email,
        freelancerAvatar: user?.avatar,
      };

      const res = await fetch("/api/gigs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create gig. Please check all required fields.");
      }

      setConfirmModalOpen(false);
      setIsSubmittedSuccess(true);
      showToast("Gig submitted successfully for administrator approval!", "success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      showToast(err.message || "Failed to submit gig.", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  // Reset form to create another
  function handleCreateAnother() {
    setFormData(DEFAULT_INITIAL_STATE);
    setCurrentStep(1);
    setCompletedSteps([]);
    setIsSubmittedSuccess(false);
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: create-gig) */}
      <FreelancerDashboardSidebar
        activeNav="create-gig"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Create Gig Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto w-full">
          {isSubmittedSuccess ? (
            /* Success State */
            <SubmissionSuccessView
              gigTitle={formData.title}
              onCreateAnother={handleCreateAnother}
            />
          ) : (
            <>
              {/* 2. Page Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Link
                      href="/dashboard/freelancer/gigs"
                      className="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition cursor-pointer shadow-2xs mr-1"
                      title="Back to My Gigs"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                    <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                      Create a New Gig
                    </h1>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 mt-1 pl-9">
                    Showcase your skills and create a service clients will love.
                  </p>
                </div>

                {/* Auto-save & Back Button */}
                <div className="flex items-center gap-3 self-start sm:self-auto pl-9 sm:pl-0">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Auto-saved {lastSavedTime}</span>
                  </div>

                  <Link
                    href="/dashboard/freelancer/gigs"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer shadow-2xs"
                  >
                    <span>Back to My Gigs</span>
                  </Link>
                </div>
              </div>

              {/* 3. Multi-Step Progress Indicator */}
              <StepProgress
                currentStep={currentStep}
                onStepClick={handleStepClick}
                completedSteps={completedSteps}
              />

              {/* Form Card Container */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
                {currentStep === 1 && (
                  <Step1Overview
                    data={formData}
                    onChange={updateFormData}
                    errors={errors}
                  />
                )}

                {currentStep === 2 && (
                  <Step2Pricing
                    packages={formData.packages}
                    onChange={(pkgs) => updateFormData({ packages: pkgs })}
                    errors={errors}
                  />
                )}

                {currentStep === 3 && (
                  <Step3Description
                    data={formData}
                    onChange={updateFormData}
                    errors={errors}
                  />
                )}

                {currentStep === 4 && (
                  <Step4Gallery
                    gallery={formData.gallery}
                    onChange={(gal) => updateFormData({ gallery: gal })}
                    errors={errors}
                  />
                )}

                {currentStep === 5 && (
                  <Step5Publish
                    data={formData}
                    onSaveDraft={handleSaveDraft}
                    onOpenPreview={() => setPreviewModalOpen(true)}
                    onSubmitForApproval={() => setConfirmModalOpen(true)}
                    isSavingDraft={isSavingDraft}
                    isSubmitting={isSubmitting}
                  />
                )}
              </div>

              {/* Step Navigation Bar (Steps 1 to 4) */}
              {currentStep < 5 && (
                <div className="rounded-3xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs flex items-center justify-between gap-4">
                  {/* Previous Button */}
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={currentStep === 1}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  {/* Right Actions */}
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveDraft}
                      disabled={isSavingDraft}
                      className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition cursor-pointer disabled:opacity-50"
                    >
                      <Save className="w-4 h-4 text-slate-400" />
                      <span>{isSavingDraft ? "Saving..." : "Save Draft"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-violet-500/20 active:scale-[0.99] transition cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </main>

        {/* Dashboard Footer */}
        <footer className="py-6 px-8 border-t border-slate-200/80 bg-white/70 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 GigMarket Inc. Freelancer Specialist Portal &amp; Smart Escrow Ledger.</span>
          <div className="flex items-center gap-4">
            <span>Guaranteed Milestones</span>
            <span>·</span>
            <span>Automated Payouts</span>
            <span>·</span>
            <span>Seller Protection</span>
          </div>
        </footer>
      </div>

      {/* Confirmation Modal */}
      <SubmitConfirmModal
        isOpen={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        onConfirm={handleFinalSubmit}
        gigTitle={formData.title}
        isSubmitting={isSubmitting}
      />

      {/* Full Preview Modal */}
      <GigPreviewFullModal
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
        data={formData}
      />
    </div>
  );
}
