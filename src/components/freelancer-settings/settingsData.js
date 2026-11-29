"use client";

export const INITIAL_SETTINGS_DATA = {
  // 1. Public Profile
  publicProfile: {
    name: "Alex Morgan",
    title: "Full Stack Web & Cloud Architect",
    bio: "Senior Full Stack Engineer with 7+ years of experience designing scalable SaaS platforms, high-throughput REST/GraphQL microservices, and modern React Native applications. Passionate about clean code, developer experience, and bulletproof architecture.",
    location: "San Francisco, CA, USA",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=320&q=80",
    availability: "Available Now", // 'Available Now' | 'Part-Time' | 'Busy' | 'On Leave'
    hourlyRate: 85,
    profileSlug: "alex-morgan",
  },

  // 2. Personal Information
  personalInfo: {
    email: "alex.morgan@devstudio.io",
    phone: "+1 (415) 892-4412",
    country: "United States",
    city: "San Francisco",
    state: "California",
    postalCode: "94107",
    timezone: "Pacific Time (US & Canada) - UTC-8",
    address: "428 Brannan St, Suite 300",
  },

  // 3. Professional Details
  professionalDetails: {
    yearsOfExperience: "7+ Years",
    summary:
      "Expertise in full stack TypeScript engineering, Next.js 15, distributed database architectures (PostgreSQL, Redis), and enterprise cloud containerization with AWS ECS and Docker.",
    employmentHistory: [
      {
        id: "emp-1",
        role: "Lead Full Stack Architect",
        company: "Stratos Cloud Inc.",
        location: "San Francisco, CA",
        startDate: "Jan 2023",
        endDate: "Present",
        isCurrent: true,
        description:
          "Lead a team of 6 engineers architecting enterprise multi-tenant analytics dashboards, reducing p99 API latency by 68% and managing automated CI/CD releases.",
      },
      {
        id: "emp-2",
        role: "Senior Backend Engineer",
        company: "VentureByte Labs",
        location: "Austin, TX",
        startDate: "Mar 2020",
        endDate: "Dec 2022",
        isCurrent: false,
        description:
          "Engineered distributed microservices using Node.js, Express, Kafka, and MongoDB handling over 12M monthly API requests with 99.99% uptime.",
      },
    ],
    education: [
      {
        id: "edu-1",
        institution: "University of California, Berkeley",
        degree: "Bachelor of Science",
        fieldOfStudy: "Computer Science & Engineering",
        graduationYear: "2018",
      },
    ],
    certifications: [
      {
        id: "cert-1",
        name: "AWS Certified Solutions Architect – Professional",
        issuer: "Amazon Web Services (AWS)",
        issueDate: "Apr 2024",
        credentialId: "AWS-PSA-882914",
      },
      {
        id: "cert-2",
        name: "Docker Certified Associate (DCA)",
        issuer: "Mirantis / Docker Inc.",
        issueDate: "Aug 2023",
        credentialId: "DCA-718290",
      },
    ],
  },

  // 4. Skills & Languages
  skillsAndLanguages: {
    maxSkills: 20,
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "AWS",
      "Docker",
      "PostgreSQL",
      "Redis",
      "GraphQL",
      "React Native",
      "Stripe API",
      "Python",
      "Prisma",
    ],
    suggestedSkills: [
      "Kubernetes",
      "Terraform",
      "FastAPI",
      "MongoDB",
      "Jest",
      "Supabase",
      "CI/CD",
      "Kafka",
    ],
    languages: [
      { id: "lang-1", language: "English", proficiency: "Native / Bilingual" },
      { id: "lang-2", language: "Spanish", proficiency: "Fluent" },
      { id: "lang-3", language: "German", proficiency: "Conversational" },
    ],
  },

  // 5. Portfolio Preview Items
  portfolioProjects: [
    {
      id: "port-1",
      title: "SaaS Metrics & Revenue Analytics Dashboard",
      category: "Web Development",
      status: "Published",
      thumbnail:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "port-2",
      title: "FinFlow Mobile Crypto & Fiat Wallet",
      category: "Mobile Development",
      status: "Published",
      thumbnail:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "port-3",
      title: "Enterprise AWS Multi-Region Infrastructure",
      category: "Cloud & DevOps",
      status: "Published",
      thumbnail:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "port-4",
      title: "NeuralVoice AI Speech-to-Speech Engine",
      category: "AI & Data",
      status: "Draft",
      thumbnail:
        "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=400&q=80",
    },
  ],

  // 6. Account Security & Sessions
  security: {
    activeSessions: [
      {
        id: "sess-1",
        device: "MacBook Pro 16-inch (macOS Sonoma)",
        browser: "Chrome 128.0",
        location: "San Francisco, USA",
        ipAddress: "192.168.1.1 (Current)",
        lastActive: "Active now",
        isCurrent: true,
      },
      {
        id: "sess-2",
        device: "iPhone 15 Pro (iOS 17.6)",
        browser: "GigMarket iOS App",
        location: "San Francisco, USA",
        ipAddress: "172.56.21.90",
        lastActive: "2 hours ago",
        isCurrent: false,
      },
      {
        id: "sess-3",
        device: "Workstation (Ubuntu 24.04 LTS)",
        browser: "Firefox 129.0",
        location: "San Jose, USA",
        ipAddress: "98.210.45.12",
        lastActive: "3 days ago",
        isCurrent: false,
      },
    ],
  },

  // 7. Notification Preferences
  notifications: {
    orderNotifications: true,
    newMessages: true,
    deliveryReminders: true,
    reviewNotifications: true,
    paymentUpdates: true,
    promotionalEmails: false,
  },
};

export const SETTINGS_TABS = [
  { id: "public-profile", label: "Public Profile", icon: "User" },
  { id: "personal-info", label: "Personal Information", icon: "FileText" },
  { id: "professional", label: "Professional Details", icon: "Briefcase" },
  { id: "skills-languages", label: "Skills & Languages", icon: "Code2" },
  { id: "portfolio", label: "Portfolio", icon: "FolderKanban" },
  { id: "security", label: "Account Security", icon: "ShieldCheck" },
  { id: "notifications", label: "Notifications", icon: "Bell" },
];
