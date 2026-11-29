import AdminManageGigsView from "@/components/admin-gigs/AdminManageGigsView";

export const metadata = {
  title: "Manage Gigs | Super Admin | GigMarket",
  description:
    "View, monitor, and manage all services, packages, pricing, and moderation across the GigMarket marketplace catalog.",
};

export default function AdminGigsPage() {
  return <AdminManageGigsView />;
}
