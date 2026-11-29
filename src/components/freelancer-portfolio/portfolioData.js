"use client";

export const PORTFOLIO_STATS = {
  totalProjects: 8,
  publishedProjects: 6,
  draftProjects: 2,
  totalViews: "14,850",
  viewsGrowth: "+18.4% this month",
};

export const PORTFOLIO_CATEGORIES = [
  "All Categories",
  "Web Development",
  "Mobile Development",
  "Cloud & DevOps",
  "AI & Data",
  "UI/UX Design",
];

export const PORTFOLIO_SKILLS = [
  "All Technologies",
  "Next.js",
  "React Native",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "AWS",
  "Docker",
  "PostgreSQL",
  "Python",
  "GraphQL",
];

export const INITIAL_PORTFOLIO_PROJECTS = [
  {
    id: "proj-1",
    title: "SaaS Metrics & Revenue Analytics Dashboard",
    shortDescription:
      "Modern real-time analytics portal with multi-tenant workspace isolation, Stripe billing synchronizer, and customizable chart widgets.",
    detailedDescription:
      "A high-performance B2B SaaS analytics application built for engineering and product leadership teams. It aggregates revenue streams, subscription churn metrics, and active session latency in real-time. Features include role-based access control, dark/light theme persistence, CSV export pipelines, and webhook handlers processing over 50,000 daily Stripe events with sub-50ms latency.",
    category: "Web Development",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    ],
    completionDate: "Nov 2026",
    status: "Published",
    viewsCount: 3420,
    liveUrl: "https://metrics-saas-demo.devstudio.io",
    sourceUrl: "https://github.com/alexrivera/saas-metrics-dashboard",
  },
  {
    id: "proj-2",
    title: "FinFlow Mobile Crypto & Fiat Wallet",
    shortDescription:
      "Cross-platform iOS and Android mobile wallet featuring biometric authentication, portfolio tracking, and instant QR peer-to-peer transfers.",
    detailedDescription:
      "Engineered from ground up using React Native and Expo Router. Implements secure enclave hardware-backed key storage for crypto private keys, Face ID / Touch ID verification, live websocket prices, and instant fiat-to-crypto conversion via third-party on-ramp APIs. Optimized animations run at consistent 60fps across modern iOS and Android devices.",
    category: "Mobile Development",
    technologies: ["React Native", "TypeScript", "Tailwind CSS", "GraphQL"],
    coverImage:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80",
    ],
    completionDate: "Oct 2026",
    status: "Published",
    viewsCount: 2890,
    liveUrl: "https://finflow-mobile.devstudio.io",
    sourceUrl: "https://github.com/alexrivera/finflow-mobile-wallet",
  },
  {
    id: "proj-3",
    title: "Enterprise AWS Multi-Region Infrastructure",
    shortDescription:
      "Infrastructure-as-code automation using Terraform, ECS Fargate, CloudFront CDN, and zero-downtime rolling blue/green deployments.",
    detailedDescription:
      "Created an enterprise-grade IaC solution managing multi-tier AWS deployments across us-east-1 and eu-central-1 regions. Includes automated VPC peering, AWS WAF security rules, TLS certificate rotations, Docker container clustering on ECS Fargate, and Datadog APM monitoring with alerting for high error rates or CPU spikes.",
    category: "Cloud & DevOps",
    technologies: ["AWS", "Docker", "Node.js", "TypeScript"],
    coverImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
    ],
    completionDate: "Sep 2026",
    status: "Published",
    viewsCount: 1950,
    liveUrl: "https://aws-infrastructure.devstudio.io",
    sourceUrl: "https://github.com/alexrivera/terraform-aws-architecture",
  },
  {
    id: "proj-4",
    title: "AI Document Intelligence & Semantic Search Engine",
    shortDescription:
      "Natural language document understanding platform utilizing vector embeddings, Pinecone index, and hybrid lexical search.",
    detailedDescription:
      "Built an AI-powered enterprise search tool that ingests PDFs, Word documents, and spreadsheets, extracts text, computes vector embeddings with OpenAI API, and stores them in a hybrid Pinecone index. Users can converse with corporate documents in conversational English and get citations directly mapped to page numbers.",
    category: "AI & Data",
    technologies: ["Python", "Next.js", "TypeScript", "PostgreSQL"],
    coverImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    ],
    completionDate: "Aug 2026",
    status: "Published",
    viewsCount: 2680,
    liveUrl: "https://doc-intel.devstudio.io",
    sourceUrl: "https://github.com/alexrivera/semantic-doc-intel",
  },
  {
    id: "proj-5",
    title: "OmniStore Luxury E-Commerce Platform",
    shortDescription:
      "Headless e-commerce storefront with instantaneous page loads, faceted search, Algolia filtering, and Stripe Elements checkout.",
    detailedDescription:
      "A blazing-fast shopping experience featuring Next.js 15 Incremental Static Regeneration, Shopify Storefront API integrations, dynamic cart state management with Zustand, and global international currency conversions. Achieved a perfect 100/100 Lighthouse performance rating on desktop and 98 on mobile devices.",
    category: "Web Development",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    coverImage:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    ],
    completionDate: "Jul 2026",
    status: "Published",
    viewsCount: 2140,
    liveUrl: "https://omnistore-luxury.devstudio.io",
    sourceUrl: "https://github.com/alexrivera/omnistore-nextjs-ecommerce",
  },
  {
    id: "proj-6",
    title: "HealthTrack Patient Telemedicine iOS App",
    shortDescription:
      "HIPAA-compliant telemedicine app facilitating HD encrypted WebRTC video consults, digital prescription renewals, and calendar booking.",
    detailedDescription:
      "Designed and engineered for a premier digital health network. Incorporates end-to-end encrypted WebRTC audio/video consultations, automated SMS/email reminders via Twilio, push notifications via Apple APNS, and secure document upload for diagnostic lab reports.",
    category: "Mobile Development",
    technologies: ["React Native", "TypeScript", "Node.js", "AWS"],
    coverImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80",
    ],
    completionDate: "Jun 2026",
    status: "Published",
    viewsCount: 1770,
    liveUrl: "https://healthtrack-telemed.devstudio.io",
    sourceUrl: "https://github.com/alexrivera/healthtrack-mobile",
  },
  {
    id: "proj-7",
    title: "NeuralVoice AI Speech-to-Speech Engine",
    shortDescription:
      "Low-latency real-time voice translation and clone synthesis streaming over bi-directional WebSockets.",
    detailedDescription:
      "An exploratory machine learning project converting real-time conversational audio into 14 international languages while preserving emotional inflection and vocal cadence. Uses FastAPI backend, PyTorch models, and a sleek Next.js waveform visualizer.",
    category: "AI & Data",
    technologies: ["Python", "Docker", "TypeScript", "Next.js"],
    coverImage:
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80",
    ],
    completionDate: "May 2026",
    status: "Draft",
    viewsCount: 0,
    liveUrl: "",
    sourceUrl: "https://github.com/alexrivera/neuralvoice-ai",
  },
  {
    id: "proj-8",
    title: "DevSprint Team Agile Kanban & Sprint Planner",
    shortDescription:
      "Collaborative project tracking workspace with live multi-cursor updates, automated burndown charts, and GitHub webhook syncing.",
    detailedDescription:
      "Modern project management application featuring drag-and-drop Kanban columns, keyboard shortcuts, markdown notes with collaborative editing via Yjs CRDTs, and real-time activity feeds.",
    category: "Web Development",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    coverImage:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    ],
    completionDate: "Apr 2026",
    status: "Draft",
    viewsCount: 0,
    liveUrl: "",
    sourceUrl: "https://github.com/alexrivera/devsprint-kanban",
  },
];
