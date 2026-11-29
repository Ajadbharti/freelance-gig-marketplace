"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import ClientDashboardSidebar from "@/components/client-dashboard/ClientDashboardSidebar";
import ClientDashboardHeader from "@/components/client-dashboard/ClientDashboardHeader";
import AccountSettingsHeader from "./AccountSettingsHeader";
import AccountSettingsNav from "./AccountSettingsNav";
import PersonalInfoSection from "./PersonalInfoSection";
import ChangePasswordSection from "./ChangePasswordSection";
import NotificationPreferencesSection from "./NotificationPreferencesSection";
import PrivacySecuritySection from "./PrivacySecuritySection";
import DeleteAccountSection from "./DeleteAccountSection";

export default function ClientAccountView() {
  const { user, updateProfile } = useAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 flex selection:bg-violet-500/20 selection:text-violet-900">
      
      {/* 1. Left Sidebar Navigation (active: settings) */}
      <ClientDashboardSidebar
        activeNav="settings"
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        
        {/* Top Header */}
        <ClientDashboardHeader
          onOpenMobile={() => setMobileSidebarOpen(true)}
        />

        {/* Account Settings Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto w-full">
          
          {/* 2. Page Header */}
          <AccountSettingsHeader />

          {/* 3. Secondary Settings Navigation Tabs */}
          <AccountSettingsNav
            activeTab={activeTab}
            onTabChange={(tabId) => setActiveTab(tabId)}
          />

          {/* 4–8. Dynamic Settings Section according to selected tab */}
          <div className="space-y-6 pt-1">
            
            {/* Tab: Personal Information or Profile Photo */}
            {(activeTab === "personal" || activeTab === "photo") && (
              <PersonalInfoSection
                currentUser={user}
                onSaveProfile={updateProfile}
              />
            )}

            {/* Tab: Change Password */}
            {activeTab === "password" && (
              <ChangePasswordSection />
            )}

            {/* Tab: Notifications */}
            {activeTab === "notifications" && (
              <NotificationPreferencesSection />
            )}

            {/* Tab: Privacy & Security */}
            {activeTab === "security" && (
              <PrivacySecuritySection />
            )}

            {/* Tab: Delete Account (Danger Zone) */}
            {activeTab === "danger" && (
              <DeleteAccountSection />
            )}

          </div>

        </main>

        {/* Dashboard Footer */}
        <footer className="py-6 px-8 border-t border-slate-200/80 bg-white/70 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 GigMarket Inc. Verified client credentials and bilateral escrow ledger.</span>
          <div className="flex items-center gap-4">
            <span>256-Bit SSL Security</span>
            <span>·</span>
            <span>GDPR &amp; SOC-2 Compliant</span>
            <span>·</span>
            <span>Two-Factor Authentication</span>
          </div>
        </footer>

      </div>

    </div>
  );
}
