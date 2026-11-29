"use client";

import { useState, useEffect } from "react";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";
import SuperAdminHeader from "@/components/super-admin/SuperAdminHeader";
import AdminSettingsHeader from "./AdminSettingsHeader";
import AdminSettingsNav from "./AdminSettingsNav";
import AdminGeneralSettings from "./AdminGeneralSettings";
import AdminMarketplaceSettings from "./AdminMarketplaceSettings";
import AdminCommissionSettings from "./AdminCommissionSettings";
import AdminOrderSettings from "./AdminOrderSettings";
import AdminPaymentSettings from "./AdminPaymentSettings";
import AdminUserAccountSettings from "./AdminUserAccountSettings";
import AdminNotificationSettings from "./AdminNotificationSettings";
import AdminSecuritySettings from "./AdminSecuritySettings";
import AdminMaintenanceSettings from "./AdminMaintenanceSettings";
import AdminMaintenancePreviewModal from "./AdminMaintenancePreviewModal";
import AdminConfirmSettingsModal from "./AdminConfirmSettingsModal";
import { DEFAULT_SETTINGS } from "./adminSettingsData";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminManageSettingsView() {
  const { showToast } = useToast();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  // Active Settings Tab
  const [activeTab, setActiveTab] = useState("general");

  // Settings Data State
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Sync settings with localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("gigmarket:platform_settings");
      if (raw) {
        const saved = JSON.parse(raw);
        setSettings((prev) => ({ ...prev, ...saved }));
      }
    } catch {}
  }, []);

  // Modals State
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: "",
    description: "",
    confirmText: "Confirm",
    variant: "primary",
    onConfirm: () => {},
  });

  // Handle section value changes
  function handleSectionChange(section, field, value) {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
    setIsDirty(true);
  }

  // Handle Save Section
  function handleSaveSection(sectionName) {
    setIsSaving(true);
    showToast(`Saving ${sectionName} configuration...`, "info");

    try {
      localStorage.setItem("gigmarket:platform_settings", JSON.stringify(settings));
    } catch {}

    setTimeout(() => {
      setIsSaving(false);
      setIsDirty(false);
      showToast(`${sectionName} saved successfully.`, "success");
    }, 400);
  }

  // Handle Reset Section to Default
  function handleResetSection(sectionKey) {
    const updated = {
      ...settings,
      [sectionKey]: { ...DEFAULT_SETTINGS[sectionKey] },
    };
    setSettings(updated);
    try {
      localStorage.setItem("gigmarket:platform_settings", JSON.stringify(updated));
    } catch {}
    showToast(`Reset ${sectionKey} settings to platform defaults.`, "info");
  }

  // Handle Save All Settings
  function handleSaveAll() {
    setIsSaving(true);
    showToast("Committing platform configuration across all modules...", "info");

    try {
      localStorage.setItem("gigmarket:platform_settings", JSON.stringify(settings));
    } catch {}

    setTimeout(() => {
      setIsSaving(false);
      setIsDirty(false);
      showToast("All platform settings updated and synchronized.", "success");
    }, 400);
  }

  // Handle Reset All Settings
  function handleResetAll() {
    setConfirmModal({
      isOpen: true,
      title: "Reset All Settings to Factory Defaults?",
      description:
        "This will restore all General, Marketplace, Commission, Order, Payment, User, Notification, and Security settings to initial system configurations.",
      confirmText: "Reset All Defaults",
      variant: "warning",
      onConfirm: () => {
        setSettings(DEFAULT_SETTINGS);
        setIsDirty(false);
        setConfirmModal((prev) => ({ ...prev, isOpen: false }));
        showToast("All settings restored to system defaults.", "success");
      },
    });
  }

  // Handle Maintenance Mode Toggle Request
  function handleRequestToggleMaintenance() {
    const isEnabling = !settings.maintenance.isMaintenanceMode;

    if (isEnabling) {
      setConfirmModal({
        isOpen: true,
        title: "Enable Platform Maintenance Mode?",
        description:
          "Enabling Maintenance Mode will redirect all visiting clients and freelancers to the maintenance splash page. Active purchases and gig browsing will be paused until maintenance mode is deactivated.",
        confirmText: "Activate Maintenance Mode",
        variant: "destructive",
        onConfirm: () => {
          handleSectionChange("maintenance", "isMaintenanceMode", true);
          setConfirmModal((prev) => ({ ...prev, isOpen: false }));
          showToast("Maintenance Mode has been enabled platform-wide.", "warning");
        },
      });
    } else {
      setConfirmModal({
        isOpen: true,
        title: "Disable Maintenance Mode & Re-open Platform?",
        description:
          "Public access will be immediately restored. Clients and freelancers can resume placing orders and accessing the marketplace.",
        confirmText: "Re-open Marketplace",
        variant: "primary",
        onConfirm: () => {
          handleSectionChange("maintenance", "isMaintenanceMode", false);
          setConfirmModal((prev) => ({ ...prev, isOpen: false }));
          showToast("Maintenance Mode deactivated. Platform is live.", "success");
        },
      });
    }
  }

  return (
    <div className="min-h-screen bg-slate-50/60 font-sans text-slate-800 antialiased flex flex-col">
      {/* Super Admin Top Navigation Header */}
      <SuperAdminHeader
        onOpenSidebar={() => setMobileSidebarOpen(true)}
        globalSearch={globalSearch}
        onGlobalSearchChange={setGlobalSearch}
      />

      {/* Main Layout Container */}
      <div className="flex flex-1 pt-16">
        {/* Persistent Super Admin Sidebar with activeNav='settings' */}
        <SuperAdminSidebar
          activeNav="settings"
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Content View Pane */}
        <main className="flex-1 lg:pl-72 w-full max-w-[100vw] overflow-x-hidden p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Page Header */}
          <AdminSettingsHeader
            isMaintenanceMode={settings.maintenance.isMaintenanceMode}
            isDirty={isDirty}
            onSaveAll={handleSaveAll}
            onResetAll={handleResetAll}
            isSaving={isSaving}
          />

          {/* Settings Body: Navigation + Active Section Form */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Settings Sidebar / Pill Navigation */}
            <AdminSettingsNav
              activeTab={activeTab}
              onSelectTab={setActiveTab}
              isMaintenanceMode={settings.maintenance.isMaintenanceMode}
            />

            {/* Active Settings Panel */}
            <div className="flex-1 min-w-0 w-full">
              {activeTab === "general" && (
                <AdminGeneralSettings
                  data={settings.general}
                  onChange={(field, val) => handleSectionChange("general", field, val)}
                  onSave={() => handleSaveSection("General Settings")}
                  onReset={() => handleResetSection("general")}
                  isSaving={isSaving}
                />
              )}

              {activeTab === "marketplace" && (
                <AdminMarketplaceSettings
                  data={settings.marketplace}
                  onChange={(field, val) => handleSectionChange("marketplace", field, val)}
                  onSave={() => handleSaveSection("Marketplace Settings")}
                  onReset={() => handleResetSection("marketplace")}
                  isSaving={isSaving}
                />
              )}

              {activeTab === "commission" && (
                <AdminCommissionSettings
                  data={settings.commission}
                  onChange={(field, val) => handleSectionChange("commission", field, val)}
                  onSave={() => handleSaveSection("Commission & Fees")}
                  onReset={() => handleResetSection("commission")}
                  isSaving={isSaving}
                />
              )}

              {activeTab === "orders" && (
                <AdminOrderSettings
                  data={settings.orders}
                  onChange={(field, val) => handleSectionChange("orders", field, val)}
                  onSave={() => handleSaveSection("Order Settings")}
                  onReset={() => handleResetSection("orders")}
                  isSaving={isSaving}
                />
              )}

              {activeTab === "payments" && (
                <AdminPaymentSettings
                  data={settings.payments}
                  onChange={(field, val) => handleSectionChange("payments", field, val)}
                  onSave={() => handleSaveSection("Payment Settings")}
                  onReset={() => handleResetSection("payments")}
                  isSaving={isSaving}
                />
              )}

              {activeTab === "users" && (
                <AdminUserAccountSettings
                  data={settings.users}
                  onChange={(field, val) => handleSectionChange("users", field, val)}
                  onSave={() => handleSaveSection("User & Account Policies")}
                  onReset={() => handleResetSection("users")}
                  isSaving={isSaving}
                />
              )}

              {activeTab === "notifications" && (
                <AdminNotificationSettings
                  data={settings.notifications}
                  onChange={(field, val) => handleSectionChange("notifications", field, val)}
                  onSave={() => handleSaveSection("Notification Preferences")}
                  onReset={() => handleResetSection("notifications")}
                  isSaving={isSaving}
                />
              )}

              {activeTab === "security" && (
                <AdminSecuritySettings
                  data={settings.security}
                  onChange={(field, val) => handleSectionChange("security", field, val)}
                  onSave={() => handleSaveSection("Security Controls")}
                  onReset={() => handleResetSection("security")}
                  isSaving={isSaving}
                />
              )}

              {activeTab === "maintenance" && (
                <AdminMaintenanceSettings
                  data={settings.maintenance}
                  onChange={(field, val) => handleSectionChange("maintenance", field, val)}
                  onSave={() => handleSaveSection("Maintenance Mode")}
                  onReset={() => handleResetSection("maintenance")}
                  onOpenPreview={() => setPreviewModalOpen(true)}
                  onRequestToggleMaintenance={handleRequestToggleMaintenance}
                  isSaving={isSaving}
                />
              )}
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 GigMarket Inc. Platform Configuration Engine v3.2</p>
            <p>Environment: Production Node Cluster • Vault Secret Encryption: AES-256-GCM</p>
          </div>
        </main>
      </div>

      {/* Maintenance Screen Live Client Preview Modal */}
      <AdminMaintenancePreviewModal
        isOpen={previewModalOpen}
        onClose={() => setPreviewModalOpen(false)}
        message={settings.maintenance.maintenanceMessage}
        expectedReturnTime={settings.maintenance.expectedReturnTime}
        supportEmail={settings.general.supportEmail}
      />

      {/* Reusable Confirmation Modal for Sensitive Changes */}
      <AdminConfirmSettingsModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal((prev) => ({ ...prev, isOpen: false }))}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        description={confirmModal.description}
        confirmText={confirmModal.confirmText}
        variant={confirmModal.variant}
      />
    </div>
  );
}
