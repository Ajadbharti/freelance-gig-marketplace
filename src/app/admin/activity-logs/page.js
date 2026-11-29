import AdminManageLogsView from "@/components/admin-activity-logs/AdminManageLogsView";

export const metadata = {
  title: "Admin Activity Logs | Admin Portal - GigMarket",
  description: "Track and review important administrative actions performed across the marketplace.",
};

export default function AdminActivityLogsAliasPage() {
  return <AdminManageLogsView />;
}
