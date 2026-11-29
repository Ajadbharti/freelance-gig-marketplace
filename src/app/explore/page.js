import { Suspense } from "react";
import GigsExplorer from "@/components/gigs/GigsExplorer";
import { GigGridSkeleton } from "@/components/ui/LoadingSkeleton";

export const metadata = {
  title: "Explore Services & Gigs | GigMarket",
  description:
    "Browse professional freelance gigs, verified talents, and engineering services under secure simulated milestone escrow.",
};

export default function ExplorePage() {
  return (
    <Suspense fallback={<GigGridSkeleton count={6} />}>
      <GigsExplorer />
    </Suspense>
  );
}
