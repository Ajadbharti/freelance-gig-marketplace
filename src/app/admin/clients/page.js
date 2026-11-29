import AdminManageClientsView from "@/components/admin-clients/AdminManageClientsView";

export const metadata = {
  title: "Clients Management | Super Admin | GigMarket",
  description:
    "View and manage all registered clients, buyers, hiring organizations, and billing transactions on GigMarket.",
};

export default function AdminClientsPage() {
  return <AdminManageClientsView />;
}
