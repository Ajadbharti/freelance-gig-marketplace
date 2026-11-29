import AdminGigApprovalsView from "@/components/admin-approvals/AdminGigApprovalsView";

export const metadata = {
  title: "Gig Approvals & Moderation | Super Admin | GigMarket",
  description:
    "Review freelancer submissions, inspect package standards against quality checklists, and decide which gigs are published on GigMarket.",
};

export default function AdminGigApprovalsAliasPage() {
  return <AdminGigApprovalsView />;
}
