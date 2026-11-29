import AdminManageFreelancersView from "@/components/admin-freelancers/AdminManageFreelancersView";

export const metadata = {
  title: "Freelancers Management | Super Admin | GigMarket",
  description:
    "Monitor and manage all registered freelancers, skills, published gigs, and account verification on GigMarket.",
};

export default function AdminFreelancersPage() {
  return <AdminManageFreelancersView />;
}
