"use client";

import { use, Suspense } from "react";
import FreelancerOrderDetailsView from "@/components/freelancer-order-details/FreelancerOrderDetailsView";

function OrderDetailsContent({ params }) {
  const resolved = use(params);
  return (
    <FreelancerOrderDetailsView initialOrderId={resolved?.id || "ORD-8790"} />
  );
}

export default function FreelancerOrderDetailsRoutePage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center font-mono text-xs text-slate-500">
          Loading order details...
        </div>
      }
    >
      <OrderDetailsContent params={params} />
    </Suspense>
  );
}
