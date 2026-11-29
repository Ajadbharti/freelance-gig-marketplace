import ClientDashboardView from "@/components/client-dashboard/ClientDashboardView";

export const metadata = {
  title: "Dashboard | GigMarket",
  description: "Your contracts, escrow and activity at a glance.",
};

export default function DashboardPage() {
  return <ClientDashboardView />;
}
