import AdminManageSettingsView from "@/components/admin-settings/AdminManageSettingsView";

export const metadata = {
  title: "Platform Settings | Admin Portal - GigMarket",
  description: "Configure marketplace preferences, security, notifications, and platform policies.",
};

export default function AdminSettingsPage() {
  return <AdminManageSettingsView />;
}
