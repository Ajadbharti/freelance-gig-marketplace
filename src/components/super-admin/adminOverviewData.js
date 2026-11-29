"use client";

export const SUPER_ADMIN_PROFILE = {
  name: "Sarah Jenkins",
  role: "Super Admin",
  email: "admin@gigmarket.io",
  avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80",
  badge: "ROOT ACCESS",
  lastLogin: "Today at 08:42 AM (San Francisco, USA)",
};

export const PLATFORM_STATS = [
  {
    id: "total-users",
    label: "Total Users",
    value: "24,850",
    numericalValue: 24850,
    change: "+14.2%",
    isPositive: true,
    comparison: "vs last month",
    description: "Combined clients & specialists",
  },
  {
    id: "total-freelancers",
    label: "Total Freelancers",
    value: "8,920",
    numericalValue: 8920,
    change: "+9.8%",
    isPositive: true,
    comparison: "vs last month",
    description: "Vetted active specialists",
  },
  {
    id: "total-clients",
    label: "Total Clients",
    value: "15,930",
    numericalValue: 15930,
    change: "+16.5%",
    isPositive: true,
    comparison: "vs last month",
    description: "Businesses & hiring managers",
  },
  {
    id: "published-gigs",
    label: "Total Published Gigs",
    value: "3,420",
    numericalValue: 3420,
    change: "+120",
    isPositive: true,
    comparison: "new this week",
    description: "Active marketplace services",
  },
  {
    id: "total-orders",
    label: "Total Orders",
    value: "42,680",
    numericalValue: 42680,
    change: "+8.4%",
    isPositive: true,
    comparison: "vs last month",
    description: "Across all 12 categories",
  },
  {
    id: "platform-revenue",
    label: "Platform Revenue",
    value: "$184,500",
    numericalValue: 184500,
    change: "+22.6%",
    isPositive: true,
    comparison: "vs last month",
    description: "Commission & marketplace fees",
  },
];

export const ANALYTICS_DATA = {
  "Last 7 Days": {
    revenue: "$38,420",
    revenueChange: "+14.8%",
    orders: "1,240",
    ordersChange: "+9.2%",
    newUsers: "480",
    usersChange: "+18.1%",
    chartPoints: [
      { label: "Mon", revenue: 4800, orders: 160, clients: 45, freelancers: 20 },
      { label: "Tue", revenue: 5200, orders: 175, clients: 50, freelancers: 22 },
      { label: "Wed", revenue: 5900, orders: 195, clients: 60, freelancers: 28 },
      { label: "Thu", revenue: 6400, orders: 210, clients: 65, freelancers: 26 },
      { label: "Fri", revenue: 7100, orders: 240, clients: 80, freelancers: 35 },
      { label: "Sat", revenue: 4600, orders: 140, clients: 40, freelancers: 18 },
      { label: "Sun", revenue: 4420, orders: 120, clients: 35, freelancers: 16 },
    ],
  },
  "Last 30 Days": {
    revenue: "$184,500",
    revenueChange: "+22.6%",
    orders: "5,820",
    ordersChange: "+14.3%",
    newUsers: "2,450",
    usersChange: "+19.4%",
    chartPoints: [
      { label: "Week 1", revenue: 38000, orders: 1250, clients: 520, freelancers: 210 },
      { label: "Week 2", revenue: 44000, orders: 1420, clients: 580, freelancers: 240 },
      { label: "Week 3", revenue: 49500, orders: 1540, clients: 640, freelancers: 270 },
      { label: "Week 4", revenue: 53000, orders: 1610, clients: 710, freelancers: 290 },
    ],
  },
  "Last 90 Days": {
    revenue: "$492,000",
    revenueChange: "+28.1%",
    orders: "16,400",
    ordersChange: "+21.5%",
    newUsers: "6,800",
    usersChange: "+24.0%",
    chartPoints: [
      { label: "Month 1", revenue: 142000, orders: 4800, clients: 1950, freelancers: 820 },
      { label: "Month 2", revenue: 165000, orders: 5400, clients: 2280, freelancers: 940 },
      { label: "Month 3", revenue: 185000, orders: 6200, clients: 2570, freelancers: 1040 },
    ],
  },
  "This Year": {
    revenue: "$1,840,000",
    revenueChange: "+36.4%",
    orders: "64,200",
    ordersChange: "+31.2%",
    newUsers: "24,850",
    usersChange: "+42.5%",
    chartPoints: [
      { label: "Q1", revenue: 360000, orders: 12800, clients: 4900, freelancers: 2100 },
      { label: "Q2", revenue: 420000, orders: 14900, clients: 5800, freelancers: 2400 },
      { label: "Q3", revenue: 490000, orders: 17200, clients: 6800, freelancers: 2800 },
      { label: "Q4 (Proj)", revenue: 570000, orders: 19300, clients: 7350, freelancers: 3100 },
    ],
  },
};

export const INITIAL_PENDING_GIGS = [
  {
    id: "gig-p1",
    title: "AI Agent Automation & LangChain Integration in Next.js",
    category: "AI & Machine Learning",
    startingPrice: 320,
    submittedDate: "2 hours ago",
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=400&q=80",
    freelancer: {
      name: "Dmitri Volkov",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
      rating: 4.95,
      completedOrders: 38,
    },
    description:
      "Enterprise autonomous AI agents built with LangChain, LlamaIndex, and OpenAI function calling. Includes streaming UI in Next.js 15 and Supabase pgvector database setup.",
  },
  {
    id: "gig-p2",
    title: "High-Volume Solana & Ethereum Web3 Smart Contracts",
    category: "Blockchain",
    startingPrice: 450,
    submittedDate: "5 hours ago",
    coverImage:
      "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=400&q=80",
    freelancer: {
      name: "Marcus Aurelius",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
      rating: 4.88,
      completedOrders: 24,
    },
    description:
      "Security-audited Rust and Solidity escrow smart contracts with automated liquidity pool routing and hardhat test coverage.",
  },
  {
    id: "gig-p3",
    title: "B2B SaaS Design System in Figma & Framer Motion",
    category: "UI/UX Design",
    startingPrice: 280,
    submittedDate: "Yesterday",
    coverImage:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=400&q=80",
    freelancer: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
      rating: 5.0,
      completedOrders: 52,
    },
    description:
      "Modern dark/light tokenized design system including 120+ customizable components, accessible color contrast ratios, and Framer prototypes.",
  },
  {
    id: "gig-p4",
    title: "Kubernetes Multi-Cluster GitOps with ArgoCD & Terraform",
    category: "DevOps & Cloud",
    startingPrice: 380,
    submittedDate: "Yesterday",
    coverImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
    freelancer: {
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
      rating: 4.98,
      completedOrders: 78,
    },
    description:
      "Production-ready Kubernetes deployment on AWS EKS or GCP GKE with sealed secrets, automated ingress routing, and Prometheus monitoring.",
  },
];

export const INITIAL_RECENT_ORDERS = [
  {
    id: "ORD-9421",
    client: {
      name: "Northstar Labs",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    },
    freelancer: {
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
    },
    gigTitle: "Full-Stack SaaS web application with Next.js and Tailwind",
    amount: 560,
    date: "Nov 28, 2026",
    status: "In Progress",
  },
  {
    id: "ORD-9418",
    client: {
      name: "Apex Dynamics",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    },
    freelancer: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
    },
    gigTitle: "High-throughput REST API with Express & MongoDB",
    amount: 320,
    date: "Nov 28, 2026",
    status: "Delivered",
  },
  {
    id: "ORD-9405",
    client: {
      name: "OmniCloud Systems",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    },
    freelancer: {
      name: "Dmitri Volkov",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    },
    gigTitle: "Enterprise AWS, Docker and Kubernetes DevOps deployment",
    amount: 750,
    date: "Nov 27, 2026",
    status: "Completed",
  },
  {
    id: "ORD-9392",
    client: {
      name: "VentureCraft Labs",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    },
    freelancer: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
    },
    gigTitle: "Mobile App with React Native and Expo Router",
    amount: 480,
    date: "Nov 27, 2026",
    status: "In Progress",
  },
  {
    id: "ORD-9380",
    client: {
      name: "HyperScale Media",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80",
    },
    freelancer: {
      name: "Brian O'Connor",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80",
    },
    gigTitle: "AI Document Intelligence & Semantic Search Engine",
    amount: 620,
    date: "Nov 26, 2026",
    status: "Completed",
  },
  {
    id: "ORD-9365",
    client: {
      name: "FinFlow Analytics",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    },
    freelancer: {
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
    },
    gigTitle: "SaaS Metrics & Revenue Analytics Dashboard",
    amount: 890,
    date: "Nov 25, 2026",
    status: "Completed",
  },
];

export const INITIAL_RECENT_USERS = [
  {
    id: "usr-1",
    name: "Jessica Albright",
    email: "jessica.a@luminus.design",
    role: "Freelancer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    registeredDate: "12 mins ago",
    status: "Active",
  },
  {
    id: "usr-2",
    name: "Thomas Sterling",
    email: "t.sterling@horizoncapital.com",
    role: "Client",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    registeredDate: "45 mins ago",
    status: "Active",
  },
  {
    id: "usr-3",
    name: "Kavita Sharma",
    email: "kavita.sharma@cloudforge.io",
    role: "Freelancer",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
    registeredDate: "2 hours ago",
    status: "Pending Verification",
  },
  {
    id: "usr-4",
    name: "Liam O'Dowd",
    email: "liam@celticventures.ie",
    role: "Client",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    registeredDate: "5 hours ago",
    status: "Active",
  },
  {
    id: "usr-5",
    name: "Sophie Zhang",
    email: "sophie.z@neuralflow.ai",
    role: "Freelancer",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
    registeredDate: "Yesterday",
    status: "Active",
  },
  {
    id: "usr-6",
    name: "CryptoBot Scalper",
    email: "bot99281@tempmail.in",
    role: "Client",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
    registeredDate: "2 days ago",
    status: "Suspended",
  },
];

export const INITIAL_ACTIVITY_FEED = [
  {
    id: "act-1",
    type: "order",
    title: "New Escrow Order Placed",
    description: "Northstar Labs deposited $560 in escrow for Order #ORD-9421.",
    timestamp: "4m ago",
  },
  {
    id: "act-2",
    type: "gig_submission",
    title: "New Gig Submitted for Review",
    description: "Dmitri Volkov submitted 'AI Agent Automation in Next.js'.",
    timestamp: "18m ago",
  },
  {
    id: "act-3",
    type: "approval",
    title: "Gig Approved by Super Admin",
    description: "Gig 'Kubernetes Multi-Cluster GitOps' published to marketplace.",
    timestamp: "1h ago",
  },
  {
    id: "act-4",
    type: "review",
    title: "5-Star Review Published",
    description: "Client Apex Dynamics left 5.0 review for Order #ORD-8712.",
    timestamp: "3h ago",
  },
  {
    id: "act-5",
    type: "suspension",
    title: "Suspicious Account Flagged & Suspended",
    description: "User CryptoBot Scalper suspended automatically by fraud detection.",
    timestamp: "5h ago",
  },
  {
    id: "act-6",
    type: "user",
    title: "New Vetted Freelancer Joined",
    description: "Jessica Albright completed KYC onboarding and verified skills.",
    timestamp: "8h ago",
  },
];

export const SYSTEM_OVERVIEW = {
  activeUsers: 1420,
  activeUsersLabel: "Online right now",
  publishedGigs: 3420,
  publishedGigsLabel: "Live across categories",
  pendingApprovals: 12,
  pendingApprovalsLabel: "Awaiting admin review",
  suspendedAccounts: 3,
  suspendedAccountsLabel: "Violated terms / fraud",
};

export const ADMIN_SIDEBAR_ITEMS = [
  { id: "overview", label: "Overview", icon: "LayoutDashboard", href: "/admin/dashboard", badge: null },
  { id: "users", label: "Manage Users", icon: "Users", href: "/admin/users", badge: null },
  { id: "freelancers", label: "Freelancers", icon: "Briefcase", href: "/admin/freelancers", badge: null },
  { id: "clients", label: "Clients", icon: "UserCheck", href: "/admin/clients", badge: null },
  { id: "gigs", label: "Manage Gigs", icon: "Package", href: "/admin/gigs", badge: null },
  { id: "gig-approvals", label: "Gig Approvals", icon: "Clock", href: "/admin/approvals", badge: "12", badgeColor: "bg-amber-100 text-amber-800" },
  { id: "categories", label: "Categories", icon: "Layers", href: "/admin/categories", badge: null },
  { id: "orders", label: "Orders", icon: "ShoppingBag", href: "/admin/orders", badge: null },
  { id: "payments", label: "Payments", icon: "DollarSign", href: "/admin/payments", badge: null },
  { id: "reviews", label: "Reviews", icon: "Star", href: "/admin/reviews", badge: null },
  { id: "reports", label: "Reports & Analytics", icon: "BarChart3", href: "/admin/analytics", badge: null },
  { id: "settings", label: "Settings", icon: "Settings", href: "/admin/settings", badge: null },
  { id: "activity-logs", label: "Admin Activity Logs", icon: "FileText", href: "/admin/logs", badge: null },
];
