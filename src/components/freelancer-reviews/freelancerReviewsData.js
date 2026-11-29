"use client";

export const FREELANCER_REVIEWS_STATS = {
  totalReviews: 48,
  averageRating: 4.9,
  fiveStarCount: 44,
  fiveStarPercentage: 91.7,
  responseRate: 98,
  responseRateTime: "Avg response: 1.5 hrs",
  distribution: [
    { stars: 5, count: 44, percentage: 91.7 },
    { stars: 4, count: 3, percentage: 6.2 },
    { stars: 3, count: 1, percentage: 2.1 },
    { stars: 2, count: 0, percentage: 0.0 },
    { stars: 1, count: 0, percentage: 0.0 },
  ],
  performanceTrends: [
    { month: "Jun", reviews: 6, rating: 4.8 },
    { month: "Jul", reviews: 8, rating: 4.9 },
    { month: "Aug", reviews: 7, rating: 5.0 },
    { month: "Sep", reviews: 9, rating: 4.9 },
    { month: "Oct", reviews: 10, rating: 5.0 },
    { month: "Nov", reviews: 8, rating: 5.0 },
  ],
  reputationHighlights: [
    { label: "Positive Feedback", value: "99.2%", change: "+0.8% this month" },
    { label: "On-Time Deliveries", value: "100%", change: "Flawless streak" },
    { label: "Order Completion", value: "98.5%", change: "Level 2 Seller" },
    { label: "Repeat Client Rate", value: "42%", change: "Top 5% in category" },
  ],
};

export const FREELANCER_GIGS_FILTER_OPTIONS = [
  "All Gigs",
  "Full-stack SaaS web application with Next.js and Tailwind",
  "High-throughput REST API with Express & MongoDB",
  "Mobile App with React Native and Expo Router",
  "Enterprise AWS, Docker and Kubernetes DevOps deployment",
];

export const INITIAL_FREELANCER_REVIEWS = [
  {
    id: "rev-1",
    client: {
      name: "Michael Torres",
      company: "VentureCraft Labs",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
      location: "Austin, TX, USA",
      ordersCount: 4,
    },
    gigTitle: "Mobile App with React Native and Expo Router",
    orderId: "ORD-8650",
    rating: 5,
    date: "Nov 21, 2026",
    comment:
      "Alex is an elite software architect! He built our cross-platform mobile app with React Native and Expo Router flawlessly. The UI transitions are buttery smooth at 60fps, authentication with biometric Face ID works out of the box, and offline sync functions seamlessly. Delivered 2 days ahead of schedule with spotless documentation.",
    tags: ["Code Quality", "Speedy Delivery", "Great Communication"],
    helpfulCount: 8,
    response: {
      text: "Thank you so much Michael! It was a true pleasure engineering the VentureCraft mobile app with you. The architecture and API contracts you provided made the integration smooth. Looking forward to our v2 roadmap!",
      date: "Nov 21, 2026",
      canEdit: true,
    },
  },
  {
    id: "rev-2",
    client: {
      name: "Sarah Chen",
      company: "Apex Dynamics",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
      location: "New York, NY, USA",
      ordersCount: 2,
    },
    gigTitle: "High-throughput REST API with Express & MongoDB",
    orderId: "ORD-8712",
    rating: 5,
    date: "Nov 16, 2026",
    comment:
      "Outstanding backend delivery! Alex refactored our legacy endpoints, implemented Redis caching layers, and decreased API p99 response times from 420ms to 28ms under high concurrent load. Complete with comprehensive Postman documentation, Dockerfiles, and Jest unit tests.",
    tags: ["Backend Performance", "Redis Optimization", "Clean Code"],
    helpfulCount: 5,
    response: {
      text: "Appreciate the glowing review, Sarah! Optimizing the pipeline and dropping that p99 latency was a fun challenge. Always here if your backend cluster needs further scaling.",
      date: "Nov 17, 2026",
      canEdit: true,
    },
  },
  {
    id: "rev-3",
    client: {
      name: "Alex Rivera",
      company: "OmniCloud Systems",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=240&q=80",
      location: "Seattle, WA, USA",
      ordersCount: 1,
    },
    gigTitle: "Enterprise AWS, Docker and Kubernetes DevOps deployment",
    orderId: "ORD-8925",
    rating: 5,
    date: "Nov 12, 2026",
    comment:
      "Alex automated our entire infrastructure deployment on AWS using Terraform, ECS Fargate, and GitHub Actions CI/CD pipelines. Security hardening, secret managers, and zero-downtime rolling deploys were configured perfectly. Will definitely hire again.",
    tags: ["DevOps Mastery", "Terraform", "Security Hardening"],
    helpfulCount: 3,
    response: null, // Awaiting response
  },
  {
    id: "rev-4",
    client: {
      name: "John Doe",
      company: "Northstar Labs Inc.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
      location: "San Francisco, CA, USA",
      ordersCount: 3,
    },
    gigTitle: "Full-stack SaaS web application with Next.js and Tailwind",
    orderId: "ORD-8790",
    rating: 5,
    date: "Nov 05, 2026",
    comment:
      "Alex is our go-to full stack developer on GigMarket. The SaaS starter platform he delivered features Next.js 15 App Router, Supabase auth, and Stripe billing with webhook web-sockets. The code is modular, type-safe, and styled with precision. 10/10 recommendation!",
    tags: ["Full Stack Pro", "Next.js 15", "Stripe Billing"],
    helpfulCount: 11,
    response: {
      text: "Thanks John! Working with Northstar Labs is always rewarding. Best of luck with your beta launch!",
      date: "Nov 06, 2026",
      canEdit: true,
    },
  },
  {
    id: "rev-5",
    client: {
      name: "David Kim",
      company: "HyperScale Media",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
      location: "Los Angeles, CA, USA",
      ordersCount: 1,
    },
    gigTitle: "Full-stack SaaS web application with Next.js and Tailwind",
    orderId: "ORD-8519",
    rating: 4,
    date: "Oct 28, 2026",
    comment:
      "Great work on the dashboard UI and data charts. Highly responsive to feedback and addressed our revision requests promptly. Only gave 4 stars because the initial staging server experienced a slight DNS delay before launch, but Alex sorted it out swiftly.",
    tags: ["Great Communication", "Fast Revisions"],
    helpfulCount: 2,
    response: {
      text: "Thank you for the constructive feedback, David! We identified the DNS propagation TTL delay with the registrar and have optimized our deployment checklist so future domain binds are instant. Really glad the UI charts and dashboards are driving value for your team!",
      date: "Oct 29, 2026",
      canEdit: true,
    },
  },
  {
    id: "rev-6",
    client: {
      name: "Elena Rostova",
      company: "FinFlow Analytics",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80",
      location: "Zurich, Switzerland",
      ordersCount: 2,
    },
    gigTitle: "High-throughput REST API with Express & MongoDB",
    orderId: "ORD-8402",
    rating: 5,
    date: "Oct 18, 2026",
    comment:
      "Remarkable professionalism and technical proficiency. Handled complex cryptographic signature validation and high-frequency webhook listeners without breaking a sweat. Clear and prompt daily progress updates.",
    tags: ["Security", "API Design", "Punctual"],
    helpfulCount: 4,
    response: null, // Awaiting response
  },
  {
    id: "rev-7",
    client: {
      name: "Marcus Aurelius Vance",
      company: "Stratum Ventures",
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=240&q=80",
      location: "London, UK",
      ordersCount: 1,
    },
    gigTitle: "Mobile App with React Native and Expo Router",
    orderId: "ORD-8330",
    rating: 5,
    date: "Sep 30, 2026",
    comment:
      "We needed an urgent build submitted to Apple TestFlight within 5 days for investor demonstrations. Alex worked diligently over the weekend, solved tricky CocoaPods dependency issues, and successfully delivered the IPA build on time. Truly saved our pitch meeting!",
    tags: ["Fast Turnaround", "Expo Mobile", "Reliable"],
    helpfulCount: 7,
    response: {
      text: "Congratulations on the successful investor demo, Marcus! Glad we got the TestFlight build approved on time. Excited to collaborate on the production release.",
      date: "Oct 01, 2026",
      canEdit: true,
    },
  },
  {
    id: "rev-8",
    client: {
      name: "Brian O'Connor",
      company: "Velocity Logistics",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=240&q=80",
      location: "Chicago, IL, USA",
      ordersCount: 1,
    },
    gigTitle: "Full-stack SaaS web application with Next.js and Tailwind",
    orderId: "ORD-8210",
    rating: 3,
    date: "Sep 14, 2026",
    comment:
      "The code delivered was solid and adheres to modern React standards. However, delivery took 1 day longer than the agreed timeline due to a scope change discussion. Alex did communicate the extra time required, but we had a tight internal milestone.",
    tags: ["Code Quality"],
    helpfulCount: 1,
    response: {
      text: "Thank you for the candid review Brian. When the additional third-party logistics API endpoints were added mid-sprint, our commitment to thorough test coverage required an extra day. We appreciate your partnership and have updated our scoping workflow to ensure zero delivery surprises.",
      date: "Sep 15, 2026",
      canEdit: true,
    },
  },
];
