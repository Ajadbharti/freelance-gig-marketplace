"use client";

export const INITIAL_PUBLISHED_REVIEWS = [
  {
    id: "rev-1",
    orderId: "ORD-8640",
    gigTitle: "Autonomous AI Agent & LangChain vector search pipeline",
    gigCover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
    package: "Standard Package",
    freelancer: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      level: "AI Specialist",
      profileUrl: "/freelancers/3",
    },
    rating: 5,
    date: "Nov 21, 2026",
    title: "Exceptional AI engineering and lightning-fast retrieval pipeline!",
    description:
      "Marcus exceeded every expectation. He built a production-ready LangChain pipeline with Pinecone vector search that handles semantic queries with under 45ms latency. Clear code documentation, tests included, and effortless deployment. Will hire again for our next sprint.",
    response: {
      text: "Thank you so much John! It was a pleasure building the architecture with your clean specifications. Best of luck with the product rollout!",
      date: "Nov 22, 2026",
    },
  },
  {
    id: "rev-2",
    orderId: "ORD-8580",
    gigTitle: "Enterprise Figma Design System & Component Tokens",
    gigCover: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=400&q=80",
    package: "Standard Package",
    freelancer: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
      level: "Top Rated Pro",
      profileUrl: "/freelancers/1",
    },
    rating: 5,
    date: "Nov 16, 2026",
    title: "Flawless Figma design system with atomic token variables",
    description:
      "Elena structured our entire component library from scratch with auto-layout v5, dark/light mode token variables, and detailed handoff documentation for our frontend engineers. Remarkable attention to detail and proactive communication.",
    response: {
      text: "Always a joy collaborating with you John! Glad the token structure seamlessly plugged into your frontend workflow.",
      date: "Nov 17, 2026",
    },
  },
  {
    id: "rev-3",
    orderId: "ORD-8480",
    gigTitle: "Cloud Kubernetes & Docker Architecture Setup",
    gigCover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
    package: "Standard Package",
    freelancer: {
      name: "Arjun Patel",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
      level: "Cloud Architect",
      profileUrl: "/freelancers/6",
    },
    rating: 5,
    date: "Nov 12, 2026",
    title: "Bulletproof multi-region infrastructure with automated CI/CD",
    description:
      "Arjun architected our AWS EKS cluster, set up Terraform Infrastructure-as-Code modules, and automated zero-downtime rolling deployments via GitHub Actions. Solid security posture and very responsive.",
    response: null,
  },
  {
    id: "rev-4",
    orderId: "ORD-8390",
    gigTitle: "Cinematic SaaS Product Demo & Video Ads",
    gigCover: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=400&q=80",
    package: "Standard Package",
    freelancer: {
      name: "David Kim",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      level: "Video Pro",
      profileUrl: "/freelancers/5",
    },
    rating: 4,
    date: "Nov 09, 2026",
    title: "High-retention 4K motion demo with great sound design",
    description:
      "David produced an engaging 60-second product demo video for our landing page. The motion graphics and zoom transitions are smooth, and the audio mixing is crisp. Required one small revision on text pacing, which was resolved quickly.",
    response: {
      text: "Thanks for the thoughtful feedback John! Loved bringing the product features to life with custom animations.",
      date: "Nov 10, 2026",
    },
  },
];

export const INITIAL_PENDING_REVIEWS = [
  {
    id: "pending-1",
    orderId: "ORD-8521",
    gigTitle: "High-throughput REST API with Express & MongoDB",
    gigCover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
    package: "Basic Package",
    amount: 65,
    freelancer: {
      name: "Priya Sharma",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
      level: "Level 2 Seller",
    },
    completedDate: "Nov 19, 2026",
    eligibleUntil: "Dec 03, 2026",
  },
  {
    id: "pending-2",
    orderId: "ORD-8410",
    gigTitle: "Mobile App Figma Prototype & Design Tokens",
    gigCover: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80",
    package: "Standard Package",
    amount: 95,
    freelancer: {
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
      level: "Top Rated",
    },
    completedDate: "Nov 14, 2026",
    eligibleUntil: "Nov 28, 2026",
  },
];
