import AdminManagePaymentsView from "@/components/admin-payments/AdminManagePaymentsView";

export const metadata = {
  title: "Payments Management | GigMarket Super Admin",
  description:
    "Monitor transactions, simulated escrow payment records, platform revenue, and freelancer earnings.",
};

export default function AdminPaymentsPage() {
  return <AdminManagePaymentsView />;
}
