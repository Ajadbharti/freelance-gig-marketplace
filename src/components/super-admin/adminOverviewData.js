"use client";

export const SUPER_ADMIN_PROFILE = {
  name: "Azad Bharti",
  role: "Super Admin",
  email: "azadbharati802223@gmail.com",
  avatar: "",
  badge: "ROOT ACCESS",
  lastLogin: "Active Now",
};

export const PLATFORM_STATS = [
  {
    id: "total-users",
    label: "Total Users",
    value: "1",
    numericalValue: 1,
    change: "0%",
    isPositive: true,
    comparison: "Super Admin provisioned",
    description: "Designated platform administrator",
  },
  {
    id: "total-freelancers",
    label: "Total Freelancers",
    value: "0",
    numericalValue: 0,
    change: "0",
    isPositive: true,
    comparison: "ready for registration",
    description: "Vetted active specialists",
  },
  {
    id: "total-clients",
    label: "Total Clients",
    value: "0",
    numericalValue: 0,
    change: "0",
    isPositive: true,
    comparison: "ready for registration",
    description: "Businesses & hiring managers",
  },
  {
    id: "published-gigs",
    label: "Total Published Gigs",
    value: "0",
    numericalValue: 0,
    change: "0",
    isPositive: true,
    comparison: "awaiting seller submissions",
    description: "Active marketplace services",
  },
  {
    id: "total-orders",
    label: "Total Orders",
    value: "0",
    numericalValue: 0,
    change: "0",
    isPositive: true,
    comparison: "no orders yet",
    description: "Across all 8 official categories",
  },
  {
    id: "platform-revenue",
    label: "Platform Revenue (Simulated)",
    value: "$0.00",
    numericalValue: 0,
    change: "Simulated",
    isPositive: true,
    comparison: "no transactions yet",
    description: "Simulated commission & fees",
  },
];

export const ANALYTICS_DATA = {
  "Last 7 Days": {
    revenue: "$0.00",
    revenueChange: "0%",
    orders: "0",
    ordersChange: "0%",
    newUsers: "1",
    usersChange: "0%",
    chartPoints: [
      { label: "Mon", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Tue", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Wed", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Thu", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Fri", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Sat", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Sun", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
    ],
  },
  "Last 30 Days": {
    revenue: "$0.00",
    revenueChange: "0%",
    orders: "0",
    ordersChange: "0%",
    newUsers: "1",
    usersChange: "0%",
    chartPoints: [
      { label: "Week 1", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Week 2", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Week 3", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Week 4", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
    ],
  },
  "This Year": {
    revenue: "$0.00",
    revenueChange: "0%",
    orders: "0",
    ordersChange: "0%",
    newUsers: "1",
    usersChange: "0%",
    chartPoints: [
      { label: "Q1", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Q2", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Q3", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
      { label: "Q4", revenue: 0, orders: 0, clients: 0, freelancers: 0 },
    ],
  },
};

export const INITIAL_PENDING_GIGS = [];

export const INITIAL_RECENT_ORDERS = [];

export const INITIAL_RECENT_USERS = [
  {
    id: "usr-admin-1",
    name: "Azad Bharti",
    email: "azadbharati802223@gmail.com",
    role: "Super Admin",
    status: "Active",
    registeredDate: "Nov 2026",
    avatar: "",
  },
];

export const INITIAL_ACTIVITY_FEED = [
  {
    id: "act-init",
    type: "system",
    title: "Marketplace Initialized",
    description: "Clean marketplace launched with Super Admin governance.",
    timestamp: "Just now",
  },
];

export const SYSTEM_OVERVIEW = {
  activeUsers: 1,
  activeUsersLabel: "Super Admin online",
  publishedGigs: 0,
  publishedGigsLabel: "Live across categories",
  pendingApprovals: 0,
  pendingApprovalsLabel: "Awaiting admin review",
  suspendedAccounts: 0,
  suspendedAccountsLabel: "No violations",
};

export const ADMIN_SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: "LayoutDashboard", href: "/admin/dashboard", badge: null },
  { id: "users", label: "Manage Users", icon: "Users", href: "/admin/users", badge: null },
  { id: "freelancers", label: "Freelancers", icon: "Briefcase", href: "/admin/freelancers", badge: null },
  { id: "clients", label: "Clients", icon: "UserCheck", href: "/admin/clients", badge: null },
  { id: "gigs", label: "Manage Gigs", icon: "Package", href: "/admin/gigs", badge: null },
  { id: "gig-approvals", label: "Gig Approvals", icon: "Clock", href: "/admin/approvals", badge: null },
  { id: "categories", label: "Categories", icon: "Layers", href: "/admin/categories", badge: null },
  { id: "orders", label: "Orders", icon: "ShoppingBag", href: "/admin/orders", badge: null },
  { id: "payments", label: "Payments", icon: "DollarSign", href: "/admin/payments", badge: null },
  { id: "reviews", label: "Reviews", icon: "Star", href: "/admin/reviews", badge: null },
  { id: "reports", label: "Reports & Analytics", icon: "BarChart3", href: "/admin/analytics", badge: null },
  { id: "settings", label: "Settings", icon: "Settings", href: "/admin/settings", badge: null },
  { id: "activity-logs", label: "Admin Activity Logs", icon: "FileText", href: "/admin/logs", badge: null },
];
