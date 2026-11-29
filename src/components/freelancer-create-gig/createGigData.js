"use client";

export const WIZARD_STEPS = [
  { id: 1, title: "Overview", subtitle: "Basic gig information" },
  { id: 2, title: "Pricing & Packages", subtitle: "Scope and deliverables" },
  { id: 3, title: "Description & Requirements", subtitle: "Details and questions" },
  { id: 4, title: "Gallery", subtitle: "Visual media & samples" },
  { id: 5, title: "Publish", subtitle: "Review and submit" },
];

export const CATEGORIES_WITH_SUBCATEGORIES = {
  "Web Development": [
    "Full-Stack Web Development",
    "Frontend (React / Next.js)",
    "Backend & REST/GraphQL APIs",
    "E-Commerce Solutions",
    "Web Application Bug Fixing",
    "Speed & SEO Optimization",
  ],
  "Mobile Apps": [
    "Cross-Platform (React Native)",
    "iOS Development (Swift / SwiftUI)",
    "Android Development (Kotlin)",
    "Flutter Applications",
    "Mobile App Architecture",
  ],
  "Cloud & DevOps": [
    "AWS Architecture & Deployment",
    "Docker & Kubernetes Orchestration",
    "CI/CD Pipelines (GitHub Actions)",
    "Terraform Infrastructure as Code",
    "Database Tuning & Backup Automation",
  ],
  "UI/UX Design": [
    "Web Application UI (Figma)",
    "Mobile App UI/UX Design",
    "Design Systems & Component Libraries",
    "Interactive Prototyping",
    "Landing Page Conversion Design",
  ],
  "AI & Machine Learning": [
    "LLM & Autonomous Agent Pipelines",
    "RAG & Vector Database Search",
    "Fine-Tuning & Model Evaluation",
    "Data Pipelines & ETL",
  ],
};

export const SERVICE_TYPES = [
  "Full Application Build",
  "Custom Feature & Integration",
  "Performance Tuning & Bug Fixing",
  "Architecture Consultation & Code Review",
];

export const POPULAR_TAGS = [
  "Next.js",
  "React.js",
  "Tailwind CSS",
  "Node.js",
  "TypeScript",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "REST API",
  "Prisma",
  "Docker",
  "AWS",
];

export const DELIVERY_TIME_OPTIONS = [
  "1 Day",
  "2 Days",
  "3 Days",
  "5 Days",
  "7 Days",
  "10 Days",
  "14 Days",
  "21 Days",
  "30 Days",
];

export const REVISION_OPTIONS = [
  "1 Revision",
  "2 Revisions",
  "3 Revisions",
  "5 Revisions",
  "Unlimited Revisions",
];

export const DEFAULT_PACKAGE_FEATURES = [
  { id: "source_code", label: "Source Code Included" },
  { id: "responsive", label: "Responsive Mobile & Desktop" },
  { id: "database", label: "Database Integration (PostgreSQL / MongoDB)" },
  { id: "api_setup", label: "Custom REST/GraphQL API & Webhooks" },
  { id: "auth_system", label: "Authentication & Role-Based Access" },
  { id: "payment_gateway", label: "Stripe / PayPal Payment Integration" },
  { id: "deployment", label: "Production Deployment (Vercel / AWS)" },
  { id: "support", label: "30-Day Post-Launch Maintenance" },
];

export const DEFAULT_INITIAL_STATE = {
  // Step 1: Overview
  title: "I will develop a modern full-stack web application with Next.js and Tailwind",
  category: "Web Development",
  subcategory: "Full-Stack Web Development",
  serviceType: "Full Application Build",
  searchTags: ["Next.js", "React.js", "Tailwind CSS", "Node.js", "PostgreSQL"],
  shortDescription: "Enterprise-grade SaaS web applications with responsive UI, rock-solid backend architecture, and seamless API integrations.",

  // Step 2: Packages
  packages: {
    basic: {
      enabled: true,
      name: "Starter MVP",
      description: "Clean single-page or landing web application with responsive UI, contact forms, and modern Next.js setup.",
      deliveryTime: "3 Days",
      revisions: "2 Revisions",
      price: 120,
      features: ["source_code", "responsive", "deployment"],
    },
    standard: {
      enabled: true,
      name: "Pro Growth",
      description: "Multi-page dynamic web application with authentication, database setup, and custom API endpoints.",
      deliveryTime: "7 Days",
      revisions: "3 Revisions",
      price: 280,
      features: ["source_code", "responsive", "database", "api_setup", "auth_system", "deployment"],
    },
    premium: {
      enabled: true,
      name: "Enterprise Scaled",
      description: "Full-scale SaaS platform with payments, admin control dashboard, automated testing, CI/CD, and 30-day warranty.",
      deliveryTime: "14 Days",
      revisions: "Unlimited Revisions",
      price: 650,
      features: [
        "source_code",
        "responsive",
        "database",
        "api_setup",
        "auth_system",
        "payment_gateway",
        "deployment",
        "support",
      ],
    },
  },

  // Step 3: Description & Requirements
  detailedDescription: `Are you looking for a modern, scalable, and high-performance web application built with industry-leading best practices? 

I am a verified Senior Full-Stack Engineer with 8+ years of production experience building high-traffic SaaS systems and intuitive web portals.

What you get with this gig:
• Complete Next.js App Router architecture with server components
• Fluid, responsive Tailwind CSS styling matching your design system
• Secure authentication (OAuth, Google, Magic Links, JWT)
• Scalable database schema with Prisma ORM (PostgreSQL, Supabase, or MongoDB)
• Comprehensive REST / GraphQL APIs with input validation and rate limiting
• Production-ready deployment to Vercel, AWS ECS, or Cloudflare

Why work with me?
✓ 100% on-time delivery record
✓ Clean, modular, and fully documented code
✓ Daily status updates and live staging preview links
✓ 100% guaranteed bilateral escrow protection on GigMarket`,

  includedDeliverables: [
    "Production-ready Next.js application codebase",
    "Complete responsive Tailwind CSS component library",
    "Database schema migrations & seed scripts",
    "RESTful API endpoints with Swagger/Postman documentation",
    "Environment variables guide & deployment README",
  ],

  faqs: [
    {
      id: "faq-1",
      question: "Can you convert my existing Figma or Adobe XD design into Next.js?",
      answer: "Yes, absolutely! I specialize in pixel-perfect translation of Figma mockups into accessible, mobile-optimized Tailwind CSS components.",
    },
    {
      id: "faq-2",
      question: "Will the source code be mine after completion?",
      answer: "Yes! 100% of the intellectual property and code repository is transferred to you upon milestone release.",
    },
    {
      id: "faq-3",
      question: "Do you offer post-launch support and bug fixes?",
      answer: "Every package comes with post-delivery revision periods, and the Enterprise package includes 30 days of complimentary support.",
    },
  ],

  clientRequirements: [
    {
      id: "req-1",
      question: "Please share a brief summary of your project vision, target audience, and key user flows.",
      type: "Free Text",
      required: true,
    },
    {
      id: "req-2",
      question: "Do you have existing Figma designs, wireframes, or brand assets?",
      type: "File Upload",
      required: false,
    },
    {
      id: "req-3",
      question: "Which cloud provider or hosting preference do you plan to use? (e.g. Vercel, AWS, Supabase)",
      type: "Multiple Choice",
      required: true,
      options: ["Vercel", "AWS / Docker", "Supabase", "I need recommendations"],
    },
  ],

  // Step 4: Gallery
  gallery: {
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    additionalImages: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    ],
    portfolioPdf: {
      name: "Alex_Morgan_Enterprise_NextJS_CaseStudy.pdf",
      size: "3.4 MB",
    },
    videoUrl: null,
  },
};
