"use client";

export const FREELANCER_PROFILE = {
  name: "Alex Morgan",
  title: "Full Stack Web & Cloud Architect",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
  initials: "AM",
  email: "alex.morgan@devstudio.io",
  rating: 4.9,
  reviewsCount: 240,
  completedOrdersCount: 420,
  level: "Top Rated Pro",
  location: "San Francisco, USA",
  badge: "Vetted Specialist",
};

export const FREELANCER_STATS = [
  {
    id: "total-gigs",
    label: "Total Gigs",
    value: "8",
    comparison: "+2 new this month",
    isPositive: true,
  },
  {
    id: "active-gigs",
    label: "Active Gigs",
    value: "6",
    comparison: "Published & searchable",
    isPositive: true,
  },
  {
    id: "pending-orders",
    label: "Pending Orders",
    value: "3",
    comparison: "1 due in 24 hours",
    isAlert: true,
  },
  {
    id: "completed-orders",
    label: "Completed Orders",
    value: "420",
    comparison: "99.2% on-time delivery",
    isPositive: true,
  },
  {
    id: "total-earnings",
    label: "Total Earnings",
    value: "$14,850",
    comparison: "+18.4% vs last month",
    isPositive: true,
  },
  {
    id: "average-rating",
    label: "Average Rating",
    value: "4.9 ★",
    comparison: "Based on 240 reviews",
    isPositive: true,
  },
];

export const EARNINGS_METRICS = {
  totalEarnings: 14850,
  pendingEscrow: 1420,
  availableWithdrawal: 3240,
  chartData: {
    monthly: [
      { label: "Jun", amount: 1650 },
      { label: "Jul", amount: 1980 },
      { label: "Aug", amount: 2450 },
      { label: "Sep", amount: 2200 },
      { label: "Oct", amount: 3100 },
      { label: "Nov", amount: 3470 },
    ],
    weekly: [
      { label: "Mon", amount: 480 },
      { label: "Tue", amount: 620 },
      { label: "Wed", amount: 890 },
      { label: "Thu", amount: 740 },
      { label: "Fri", amount: 960 },
      { label: "Sat", amount: 510 },
      { label: "Sun", amount: 420 },
    ],
    yearly: [
      { label: "2023", amount: 8900 },
      { label: "2024", amount: 12400 },
      { label: "2025", amount: 16800 },
      { label: "2026", amount: 14850 },
    ],
  },
};

export const FREELANCER_RECENT_ORDERS = [
  {
    id: "ORD-8790",
    gigTitle: "Full-stack SaaS web application with Next.js and Tailwind",
    gigCover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80",
    client: {
      name: "John Doe",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
      company: "Northstar Labs",
    },
    orderDate: "Nov 22, 2026",
    deliveryDate: "Nov 30, 2026",
    amount: 280,
    status: "In Progress",
    statusColor: "bg-violet-50 text-violet-700 border-violet-200",
  },
  {
    id: "ORD-8712",
    gigTitle: "High-throughput REST API with Express & MongoDB",
    gigCover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
    client: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
      company: "Apex Dynamics",
    },
    orderDate: "Nov 20, 2026",
    deliveryDate: "Nov 26, 2026",
    amount: 160,
    status: "Delivered",
    statusColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    id: "ORD-8650",
    gigTitle: "Mobile App with React Native and Expo Router",
    gigCover: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80",
    client: {
      name: "Michael Torres",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      company: "VentureCraft",
    },
    orderDate: "Nov 15, 2026",
    deliveryDate: "Nov 21, 2026",
    amount: 320,
    status: "Completed",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "ORD-8590",
    gigTitle: "Cloud Kubernetes & Docker Architecture Setup",
    gigCover: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80",
    client: {
      name: "Emily Watson",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
      company: "CloudScale Inc",
    },
    orderDate: "Nov 10, 2026",
    deliveryDate: "Nov 15, 2026",
    amount: 190,
    status: "Completed",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
];

export const FREELANCER_ACTIVE_GIGS = [
  {
    id: "gig-saas",
    title: "Full-stack SaaS web application with Next.js and Tailwind",
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    startingPrice: 120,
    views: "2.4k",
    clicks: "580",
    orders: 34,
    status: "Active",
  },
  {
    id: "gig-mobile",
    title: "High-converting cross-platform mobile apps with React Native",
    cover: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
    startingPrice: 240,
    views: "1.9k",
    clicks: "410",
    orders: 22,
    status: "Active",
  },
  {
    id: "gig-cloud",
    title: "Enterprise AWS, Docker and Kubernetes DevOps deployment",
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    startingPrice: 150,
    views: "1.5k",
    clicks: "320",
    orders: 18,
    status: "Active",
  },
];

export const FREELANCER_RECENT_MESSAGES = [
  {
    id: "msg-1",
    clientName: "John Doe",
    clientCompany: "Northstar Labs",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
    lastMessage: "Hi Alex, the Next.js auth preview looks super crisp! When can we test the Stripe webhook sync?",
    timestamp: "12m ago",
    unread: true,
  },
  {
    id: "msg-2",
    clientName: "Sarah Chen",
    clientCompany: "Apex Dynamics",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
    lastMessage: "Thank you for delivering the REST API ahead of schedule. Reviewing the Postman collection now.",
    timestamp: "2h ago",
    unread: false,
  },
  {
    id: "msg-3",
    clientName: "Michael Torres",
    clientCompany: "VentureCraft",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    lastMessage: "Milestone funds released! Leaving you a 5-star review right now.",
    timestamp: "1d ago",
    unread: false,
  },
];

export const FREELANCER_RECENT_REVIEWS = [
  {
    id: "rev-1",
    clientName: "Michael Torres",
    clientCompany: "Founder, VentureCraft",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    date: "Nov 21, 2026",
    gigTitle: "Mobile App with React Native and Expo",
    description: "Alex is in the top 1% of engineers on GigMarket. Delivered a buttery-smooth 60fps mobile app architecture with clean TypeScript code and exhaustive docs.",
  },
  {
    id: "rev-2",
    clientName: "Elena Rostova",
    clientCompany: "Design Lead, Studio Brand",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    date: "Nov 15, 2026",
    gigTitle: "Full-stack SaaS web application with Next.js",
    description: "Flawless communication, proactive problem solving, and delivered 2 days ahead of the deadline. Will hire again without hesitation.",
  },
];
