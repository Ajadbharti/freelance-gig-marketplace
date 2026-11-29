import AdminManageReviewsView from "@/components/admin-reviews/AdminManageReviewsView";

export const metadata = {
  title: "Reviews Management | GigMarket Super Admin",
  description:
    "Monitor client feedback, star rating distribution, review quality, and reported reviews across the marketplace.",
};

export default function AdminReviewsPage() {
  return <AdminManageReviewsView />;
}
