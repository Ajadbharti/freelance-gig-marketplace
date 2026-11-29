import AdminManageUsersView from "@/components/admin-users/AdminManageUsersView";

export const metadata = {
  title: "Manage Users | Super Admin | GigMarket",
  description:
    "View, monitor, and manage all registered clients and freelancers on GigMarket.",
};

export default function AdminUsersPage() {
  return <AdminManageUsersView />;
}
