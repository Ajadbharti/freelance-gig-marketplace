"use client";

export const INITIAL_GIGS = [
  {
    id: "GIG-101",
    title: "Full-stack SaaS web application with Next.js and Tailwind CSS",
    slug: "full-stack-saas-web-application-nextjs-tailwind",
    category: "Web Development",
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    startingPrice: 120,
    orders: 34,
    views: 2420,
    clicks: 580,
    rating: 4.9,
    reviewsCount: 42,
    createdAt: "2026-10-12",
    deliveryDays: 5,
    status: "Published",
    rejectionReason: null,
    description: "Architect high-performance enterprise SaaS platforms featuring secure auth, Prisma ORM, Stripe billing, and responsive UI.",
  },
  {
    id: "GIG-102",
    title: "High-converting cross-platform mobile apps with React Native",
    slug: "high-converting-cross-platform-mobile-apps-react-native",
    category: "Mobile Apps",
    cover: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
    startingPrice: 240,
    orders: 22,
    views: 1910,
    clicks: 410,
    rating: 5.0,
    reviewsCount: 28,
    createdAt: "2026-10-18",
    deliveryDays: 7,
    status: "Published",
    rejectionReason: null,
    description: "Native iOS and Android application with fluid animations, push notifications, offline caching, and biometric sign-in.",
  },
  {
    id: "GIG-103",
    title: "Enterprise AWS, Docker and Kubernetes DevOps deployment",
    slug: "enterprise-aws-docker-kubernetes-devops-deployment",
    category: "Cloud & DevOps",
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    startingPrice: 150,
    orders: 18,
    views: 1490,
    clicks: 320,
    rating: 4.8,
    reviewsCount: 16,
    createdAt: "2026-11-01",
    deliveryDays: 4,
    status: "Published",
    rejectionReason: null,
    description: "CI/CD automated pipelines with GitHub Actions, Terraform Infrastructure as Code, and auto-scaling ECS/EKS clusters.",
  },
  {
    id: "GIG-104",
    title: "AI Agent & Large Language Model Fine-Tuning Pipeline",
    slug: "ai-agent-llm-fine-tuning-pipeline",
    category: "AI & Data Engineering",
    cover: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80",
    startingPrice: 350,
    orders: 0,
    views: 140,
    clicks: 35,
    rating: 0.0,
    reviewsCount: 0,
    createdAt: "2026-11-20",
    deliveryDays: 6,
    status: "Approved",
    rejectionReason: null,
    description: "Custom RAG workflows, vector database embeddings with Pinecone, and function-calling autonomous tool integrations.",
  },
  {
    id: "GIG-105",
    title: "Interactive 3D WebGL Three.js Landing Pages & Micro-Interactions",
    slug: "interactive-3d-webgl-threejs-landing-pages",
    category: "Web Development",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    startingPrice: 180,
    orders: 0,
    views: 0,
    clicks: 0,
    rating: 0.0,
    reviewsCount: 0,
    createdAt: "2026-11-25",
    deliveryDays: 4,
    status: "Pending Approval",
    rejectionReason: null,
    description: "Hardware-accelerated shader animations, 3D product visualizers, and smooth scroll interactions using GSAP.",
  },
  {
    id: "GIG-106",
    title: "Figma to React Tailwind Pixel-Perfect Component System",
    slug: "figma-to-react-tailwind-pixel-perfect-conversion",
    category: "UI/UX Design",
    cover: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
    startingPrice: 80,
    orders: 0,
    views: 0,
    clicks: 0,
    rating: 0.0,
    reviewsCount: 0,
    createdAt: "2026-11-26",
    deliveryDays: 2,
    status: "Draft",
    rejectionReason: null,
    description: "Handcrafted modular React components adhering 100% to Figma design specifications and WCAG 2.1 accessibility.",
  },
  {
    id: "GIG-107",
    title: "Cryptocurrency Automated Arbitrage Bot with Flash Loans",
    slug: "cryptocurrency-arbitrage-bot-flash-loans",
    category: "Web Development",
    cover: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=600&q=80",
    startingPrice: 500,
    orders: 0,
    views: 12,
    clicks: 2,
    rating: 0.0,
    reviewsCount: 0,
    createdAt: "2026-11-15",
    deliveryDays: 10,
    status: "Rejected",
    rejectionReason: "Requires financial advisory disclaimer & third-party verified algorithmic execution licensing.",
    description: "High-frequency triangular arbitrage smart contract execution across Uniswap and SushiSwap liquidity pools.",
  },
  {
    id: "GIG-108",
    title: "Legacy PHP & MySQL Database Optimization and Index Tuning",
    slug: "legacy-php-mysql-database-optimization",
    category: "Web Development",
    cover: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80",
    startingPrice: 95,
    orders: 8,
    views: 840,
    clicks: 180,
    rating: 4.6,
    reviewsCount: 6,
    createdAt: "2026-09-10",
    deliveryDays: 3,
    status: "Suspended",
    rejectionReason: "Temporarily paused by freelancer for capacity planning and pending benchmark revisions.",
    description: "Slow query profiling with EXPLAIN ANALYZE, query rewrite optimization, and Redis caching layers.",
  },
];

export const GIG_CATEGORIES = [
  "All Categories",
  "Web Development",
  "Mobile Apps",
  "Cloud & DevOps",
  "UI/UX Design",
  "AI & Data Engineering",
];

export const GIG_STATUSES = [
  "All",
  "Draft",
  "Pending",
  "Approved",
  "Published",
  "Rejected",
  "Suspended",
];

export const GIG_SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "most_orders", label: "Most Orders" },
  { value: "highest_rated", label: "Highest Rated" },
  { value: "highest_price", label: "Highest Starting Price" },
  { value: "lowest_price", label: "Lowest Starting Price" },
];

export const STATUS_CONFIG = {
  Published: {
    label: "Published",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
    description: "Live on marketplace and accepting client orders.",
  },
  Approved: {
    label: "Approved",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-500",
    description: "Verified by moderation. Ready for live publishing.",
  },
  "Pending Approval": {
    label: "Pending Approval",
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
    dot: "bg-amber-500",
    description: "Under editorial guidelines and security compliance check.",
  },
  Draft: {
    label: "Draft",
    bg: "bg-slate-100",
    text: "text-slate-700",
    border: "border-slate-300",
    dot: "bg-slate-400",
    description: "Unpublished work in progress. Only visible to you.",
  },
  Rejected: {
    label: "Rejected",
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    dot: "bg-rose-500",
    description: "Does not meet current marketplace guidelines. Needs edits.",
  },
  Suspended: {
    label: "Suspended",
    bg: "bg-orange-50",
    text: "text-orange-800",
    border: "border-orange-200",
    dot: "bg-orange-500",
    description: "Temporarily deactivated or hidden from search results.",
  },
};

/**
 * Valid actions allowed based on gig status
 */
export function getValidActionsForStatus(status) {
  switch (status) {
    case "Published":
      return ["view", "preview", "edit", "duplicate", "suspend"];
    case "Approved":
      return ["view", "preview", "edit", "duplicate"];
    case "Pending Approval":
      return ["preview", "edit"];
    case "Draft":
      return ["edit", "preview", "duplicate", "delete"];
    case "Rejected":
      return ["edit", "preview", "delete"];
    case "Suspended":
      return ["edit", "preview", "duplicate", "delete"];
    default:
      return ["preview", "edit"];
  }
}
