/**
 * Clean Initial Data for Admin Activity Logs
 */

export const LOG_STATS = {
  totalActivities: 1,
  userActions: 0,
  gigActions: 0,
  securityEvents: 1,
};

export const ACTION_TYPES = [
  "All Actions",
  "User Account Suspended",
  "User Account Reactivated",
  "Freelancer Profile Updated",
  "Gig Approved",
  "Gig Rejected",
  "Gig Suspended",
  "Category Created",
  "Order Status Updated",
  "Review Hidden",
  "Platform Settings Changed",
  "Maintenance Mode Enabled",
  "Platform Initialized",
];

export const TARGET_RESOURCES = [
  "All Resources",
  "User",
  "Freelancer",
  "Client",
  "Gig",
  "Order",
  "Review",
  "Category",
  "Settings",
  "Security",
  "System",
];

export const ADMIN_ACCOUNTS = [
  { id: "all", label: "All Admins" },
  { id: "azad", label: "Azad Bharti (Super Admin)" },
  { id: "system", label: "System Daemon" },
];

export const INITIAL_ACTIVITY_LOGS = [
  {
    id: "ACT-0001",
    timestamp: "2026-11-29 00:00:00",
    relativeTime: "Just now",
    admin: {
      name: "Azad Bharti",
      email: "azadbharati802223@gmail.com",
      role: "Super Admin (Platform Owner)",
      avatar: "",
    },
    action: "Platform Initialized",
    actionCategory: "Security",
    targetResource: "System",
    targetResourceId: "GOVERNANCE-CORE",
    targetResourceName: "Marketplace Initialization",
    details: "Marketplace initialized with Super Admin access and clean production baseline.",
    ipAddress: "127.0.0.1",
    userAgent: "Chrome / macOS",
    severity: "low",
  },
];
