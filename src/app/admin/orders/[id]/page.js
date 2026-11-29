"use client";

import { use, Suspense } from "react";
import AdminOrderDetailsView from "@/components/admin-order-details/AdminOrderDetailsView";

function AdminOrderContent({ params }) {
  const resolved = use(params);
  const orderId = resolved?.id || "ORD-88219";

  return <AdminOrderDetailsView orderId={orderId} />;
}

export default function AdminOrderDynamicPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50/60 flex items-center justify-center font-mono text-xs text-slate-500">
          Loading order details...
        </div>
      }
    >
      <AdminOrderContent params={params} />
    </Suspense>
  );
}
