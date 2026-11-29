"use client";

import { INITIAL_ORDERS_DATA } from "@/components/admin-orders/adminOrdersData";

/**
 * Builds the 8-milestone timeline required by marketplace orders:
 * 1. Order Placed
 * 2. Payment Confirmed
 * 3. Requirements Submitted
 * 4. Order Accepted
 * 5. Work In Progress
 * 6. Work Delivered
 * 7. Revision Requested (if applicable)
 * 8. Order Completed
 */
export function buildOrderMilestones(order) {
  const status = order.status;

  const milestones = [
    {
      id: "order_placed",
      stepNumber: 1,
      title: "Order Placed",
      status: "completed",
      date: `${order.dates.orderDate} at 10:14 AM`,
      summary: `Order initiated by client ${order.client.name} for ${order.package.name} package.`,
      actor: "Client",
      badge: "Completed",
    },
    {
      id: "payment_confirmed",
      stepNumber: 2,
      title: "Payment Confirmed",
      status: "completed",
      date: `${order.dates.orderDate} at 10:15 AM`,
      summary: `Payment of $${order.financials.orderAmount.toFixed(2)} captured via ${order.financials.paymentMethod} and secured in escrow.`,
      actor: "Payment Gateway",
      badge: "Escrow Secured",
    },
    {
      id: "requirements_submitted",
      stepNumber: 3,
      title: "Requirements Submitted",
      status: status === "Pending" && !order.requirements?.brief ? "current" : "completed",
      date: `${order.dates.orderDate} at 11:30 AM`,
      summary: `Client submitted project specifications and ${(order.requirements?.attachments || []).length} reference files.`,
      actor: "Client",
      badge: "Brief Received",
    },
    {
      id: "order_accepted",
      stepNumber: 4,
      title: "Order Accepted",
      status:
        status === "Pending"
          ? "pending"
          : "completed",
      date:
        status === "Pending"
          ? "Awaiting Acceptance"
          : `${order.dates.orderDate} at 01:20 PM`,
      summary:
        status === "Pending"
          ? `Freelancer ${order.freelancer.name} has 24 hours to review and accept the order.`
          : `Freelancer ${order.freelancer.name} accepted the project requirements.`,
      actor: "Freelancer",
      badge: status === "Pending" ? "Action Required" : "Accepted",
    },
    {
      id: "work_in_progress",
      stepNumber: 5,
      title: "Work In Progress",
      status:
        status === "Pending"
          ? "pending"
          : status === "In Progress"
          ? "current"
          : status === "Cancelled"
          ? "cancelled"
          : "completed",
      date:
        status === "In Progress"
          ? `Started on ${order.dates.orderDate} • Target: ${order.dates.deliveryDate}`
          : status === "Pending"
          ? "Scheduled after acceptance"
          : `${order.dates.orderDate} - ${order.dates.deliveryDate}`,
      summary:
        status === "In Progress"
          ? `Active development sprint in progress. Target delivery deadline: ${order.dates.deliveryDate}.`
          : status === "Cancelled"
          ? "Order cancelled before completion."
          : `Deliverables developed according to ${order.package.name} package specifications.`,
      actor: "Freelancer",
      badge: status === "In Progress" ? "In Progress" : status === "Cancelled" ? "Terminated" : "Done",
    },
    {
      id: "work_delivered",
      stepNumber: 6,
      title: "Work Delivered",
      status:
        status === "Delivered"
          ? "current"
          : status === "Revision Requested" || status === "Completed"
          ? "completed"
          : status === "Cancelled"
          ? "cancelled"
          : "pending",
      date:
        order.delivery?.deliveredAt ||
        (status === "Delivered" || status === "Completed"
          ? `${order.dates.deliveryDate} at 06:15 PM`
          : `Estimated: ${order.dates.deliveryDate}`),
      summary:
        order.delivery?.deliveredAt || status === "Delivered" || status === "Completed"
          ? `Deliverables package submitted with ${(order.delivery?.files || []).length || 2} files for client review.`
          : "Awaiting final delivery submission from specialist.",
      actor: "Freelancer",
      badge:
        status === "Delivered"
          ? "Under Client Review"
          : status === "Revision Requested" || status === "Completed"
          ? "Delivered"
          : "Pending Delivery",
    },
    {
      id: "revision_requested",
      stepNumber: 7,
      title: "Revision Requested",
      status:
        status === "Revision Requested"
          ? "current"
          : order.revisions?.count > 0
          ? "completed"
          : "skipped", // skipped if completed with 0 revisions
      date:
        status === "Revision Requested"
          ? "Active Revision Cycle"
          : order.revisions?.count > 0
          ? "Revision Cycle Resolved"
          : "No Revisions Requested",
      summary:
        status === "Revision Requested"
          ? `Client requested revision: "${order.revisions?.history?.[0]?.reason || "Additional adjustments requested."}"`
          : order.revisions?.count > 0
          ? `Completed ${order.revisions.count} requested revision cycles.`
          : "Delivery satisfied requirements without formal revision requests.",
      actor: "Client",
      badge:
        status === "Revision Requested"
          ? "Revision In Progress"
          : order.revisions?.count > 0
          ? "Revised"
          : "Not Applicable",
    },
    {
      id: "order_completed",
      stepNumber: 8,
      title: "Order Completed",
      status:
        status === "Completed"
          ? "completed"
          : status === "Cancelled"
          ? "cancelled"
          : "pending",
      date:
        status === "Completed"
          ? order.dates.completedDate || `${order.dates.deliveryDate} at 10:15 AM`
          : status === "Cancelled"
          ? "Order Cancelled"
          : "Pending Final Approval",
      summary:
        status === "Completed"
          ? `Client confirmed approval. $${order.financials.freelancerEarnings.toFixed(2)} escrow funds released to freelancer balance.`
          : status === "Cancelled"
          ? "Order closed with cancellation record."
          : "Awaiting final client acceptance to trigger escrow release.",
      actor: "Escrow Release",
      badge: status === "Completed" ? "Completed" : status === "Cancelled" ? "Cancelled" : "Pending",
    },
  ];

  return milestones;
}

/**
 * Builds realistic admin audit log events for the order
 */
export function buildOrderAuditHistory(order) {
  const baseDate = order.dates.orderDate;

  return [
    {
      id: "aud-001",
      timestamp: `${baseDate} at 10:14:22 AM`,
      actor: "System Automation",
      actorRole: "Automated Gateway",
      action: "Order Created & Pre-Authorization",
      category: "financial",
      details: `Client ${order.client.name} authorized payment of $${order.financials.orderAmount.toFixed(2)} via ${order.financials.paymentMethod}. Transaction ref: ${order.financials.transactionId}.`,
      ip: "192.168.1.104 (San Francisco, US)",
    },
    {
      id: "aud-002",
      timestamp: `${baseDate} at 10:15:01 AM`,
      actor: "GigMarket Escrow Vault",
      actorRole: "Smart Escrow Service",
      action: "Escrow Allocation Locked",
      category: "financial",
      details: `Allocated $${order.financials.orderAmount.toFixed(2)} into multi-sig marketplace escrow. Platform commission locked at $${order.financials.platformFee.toFixed(2)} (10%).`,
      ip: "Internal Microservice",
    },
    {
      id: "aud-003",
      timestamp: `${baseDate} at 11:30:45 AM`,
      actor: order.client.name,
      actorRole: "Client",
      action: "Requirements & Assets Uploaded",
      category: "order",
      details: `Project brief submitted (${order.requirements?.brief?.length || 120} chars) with ${(order.requirements?.attachments || []).length} attachment files verified for malware.`,
      ip: "74.125.210.84 (New York, US)",
    },
    {
      id: "aud-004",
      timestamp: `${baseDate} at 01:20:11 PM`,
      actor: order.freelancer.name,
      actorRole: "Freelancer Specialist",
      action: "Order Accepted & SOW Confirmed",
      category: "order",
      details: `Freelancer confirmed receipt of deliverables scope and committed to ${order.package.deliveryTimeDays}-day delivery deadline.`,
      ip: "82.165.197.1 (Berlin, DE)",
    },
    {
      id: "aud-005",
      timestamp: `${baseDate} at 02:45:00 PM`,
      actor: "Super Admin (Sarah Jenkins)",
      actorRole: "Platform Super Admin",
      action: "Automated Risk Scoring & Compliance Check",
      category: "admin",
      details: `Passed automated fraud & AML verification. Risk Score: 2/100 (Low Risk). Verified client Stripe billing address matches IP geolocation.`,
      ip: "10.0.4.18 (Admin HQ)",
    },
    ...(order.status === "Delivered" || order.status === "Completed"
      ? [
          {
            id: "aud-006",
            timestamp: `${order.dates.deliveryDate} at 06:15:00 PM`,
            actor: order.freelancer.name,
            actorRole: "Freelancer Specialist",
            action: "Deliverables Uploaded to Vault",
            category: "order",
            details: `Uploaded production zip deliverables (${(order.delivery?.files || []).length || 2} files). Delivery message logged in client chat.`,
            ip: "82.165.197.1 (Berlin, DE)",
          },
        ]
      : []),
    ...(order.status === "Revision Requested"
      ? [
          {
            id: "aud-007",
            timestamp: `${order.dates.deliveryDate} at 11:00:20 AM`,
            actor: order.client.name,
            actorRole: "Client",
            action: "Revision Cycle Initiated",
            category: "order",
            details: `Client submitted formal revision request #1. Delivery clock paused for 48 hours.`,
            ip: "74.125.210.84 (New York, US)",
          },
        ]
      : []),
    ...(order.status === "Completed"
      ? [
          {
            id: "aud-008",
            timestamp: `${order.dates.completedDate || order.dates.deliveryDate} at 10:15:33 AM`,
            actor: order.client.name,
            actorRole: "Client",
            action: "Order Acceptance & Sign-off",
            category: "order",
            details: `Client reviewed deliverables and marked order as Completed with 5-star rating.`,
            ip: "74.125.210.84 (New York, US)",
          },
          {
            id: "aud-009",
            timestamp: `${order.dates.completedDate || order.dates.deliveryDate} at 10:15:34 AM`,
            actor: "GigMarket Escrow Vault",
            actorRole: "Financial Settlement",
            action: "Escrow Payout Disbursed",
            category: "financial",
            details: `Released $${order.financials.freelancerEarnings.toFixed(2)} to freelancer's available balance. Retained $${order.financials.platformFee.toFixed(2)} platform revenue.`,
            ip: "Internal Ledger",
          },
        ]
      : []),
    ...(order.status === "Cancelled"
      ? [
          {
            id: "aud-010",
            timestamp: `${order.dates.orderDate} at 03:20:10 PM`,
            actor: "Super Admin (Sarah Jenkins)",
            actorRole: "Platform Super Admin",
            action: "Administrative Order Cancellation",
            category: "admin",
            details: `Order cancelled under mutual agreement. Full 100% refund of $${order.financials.orderAmount.toFixed(2)} returned to client card via Stripe.`,
            ip: "10.0.4.18 (Admin HQ)",
          },
        ]
      : []),
  ];
}

/**
 * Returns complete order details by id, falling back to ORD-88219 if not found
 */
export function getOrderDetailsById(id) {
  const match = INITIAL_ORDERS_DATA.find((o) => o.id === id);
  const order = match || INITIAL_ORDERS_DATA[0];

  return {
    ...order,
    milestones: buildOrderMilestones(order),
    auditHistory: buildOrderAuditHistory(order),
  };
}
