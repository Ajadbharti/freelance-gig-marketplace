import AdminManageOrdersView from "@/components/admin-orders/AdminManageOrdersView";

export const metadata = {
  title: "Orders Management | GigMarket Super Admin",
  description:
    "Monitor and manage all client purchases, milestone deliverables, payments, and freelancer orders across the marketplace.",
};

export default function AdminOrdersPage() {
  return <AdminManageOrdersView />;
}
