"use client";

import { useState } from "react";
import FreelancerDashboardSidebar from "@/components/freelancer-dashboard/FreelancerDashboardSidebar";
import FreelancerDashboardHeader from "@/components/freelancer-dashboard/FreelancerDashboardHeader";
import SettingsNav from "./SettingsNav";
import PublicProfileSection from "./PublicProfileSection";
import PersonalInformationSection from "./PersonalInformationSection";
import ProfessionalDetailsSection from "./ProfessionalDetailsSection";
import SkillsLanguagesSection from "./SkillsLanguagesSection";
import PortfolioManagementSection from "./PortfolioManagementSection";
import AccountSecuritySection from "./AccountSecuritySection";
import NotificationsSection from "./NotificationsSection";
import DangerZoneSection from "./DangerZoneSection";
import { INITIAL_SETTINGS_DATA } from "./settingsData";
import { useToast } from "@/components/ui/ToastProvider";
import { Sparkles } from "lucide-react";

export default function FreelancerSettingsView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Active secondary navigation tab
  const [activeTab, setActiveTab] = useState("public-profile");

  // State models
  const [settingsData, setSettingsData] = useState(INITIAL_SETTINGS_DATA);

  function handleSavePublicProfile(updated) {
    setSettingsData((prev) => ({
      ...prev,
      publicProfile: { ...prev.publicProfile, ...updated },
    }));
  }

  function handleSavePersonalInfo(updated) {
    setSettingsData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...updated },
    }));
  }

  function handleSaveProfessional(updated) {
    setSettingsData((prev) => ({
      ...prev,
      professionalDetails: { ...prev.professionalDetails, ...updated },
    }));
  }

  function handleSaveSkills(updated) {
    setSettingsData((prev) => ({
      ...prev,
      skillsAndLanguages: { ...prev.skillsAndLanguages, ...updated },
    }));
  }

  function handleSaveNotifications(updated) {
    setSettingsData((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, ...updated },
    }));
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      {/* 1. Left Sidebar Navigation (active: settings) */}
      <FreelancerDashboardSidebar
        activeNav="settings"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0 min-h-screen">
        {/* Top Header */}
        <FreelancerDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Page Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full space-y-7">
          {/* 2. Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-headline tracking-tight">
                  Profile Settings
                </h1>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold border border-violet-100 shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                  <span>Pro Profile</span>
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
                Build a professional profile that helps clients understand your skills and experience.
              </p>
            </div>
          </div>

          {/* 3. Settings Navigation Tabs */}
          <SettingsNav activeTab={activeTab} onSelectTab={setActiveTab} />

          {/* 4 - 10. Active Tab Content Panel */}
          <div className="space-y-7">
            {activeTab === "public-profile" && (
              <PublicProfileSection
                initialData={settingsData.publicProfile}
                onSave={handleSavePublicProfile}
              />
            )}

            {activeTab === "personal-info" && (
              <PersonalInformationSection
                initialData={settingsData.personalInfo}
                onSave={handleSavePersonalInfo}
              />
            )}

            {activeTab === "professional" && (
              <ProfessionalDetailsSection
                initialData={settingsData.professionalDetails}
                onSave={handleSaveProfessional}
              />
            )}

            {activeTab === "skills-languages" && (
              <SkillsLanguagesSection
                initialData={settingsData.skillsAndLanguages}
                onSave={handleSaveSkills}
              />
            )}

            {activeTab === "portfolio" && (
              <PortfolioManagementSection
                projects={settingsData.portfolioProjects}
              />
            )}

            {activeTab === "security" && (
              <div className="space-y-7">
                <AccountSecuritySection
                  initialSecurity={settingsData.security}
                  onSavePassword={() => showToast("Password updated successfully", "success")}
                />
                <DangerZoneSection />
              </div>
            )}

            {activeTab === "notifications" && (
              <NotificationsSection
                initialNotifications={settingsData.notifications}
                onSave={handleSaveNotifications}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
