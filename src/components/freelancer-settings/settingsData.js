"use client";

export const INITIAL_SETTINGS_DATA = {
  // 1. Public Profile
  publicProfile: {
    name: "",
    title: "",
    bio: "",
    location: "",
    avatar: "",
    availability: "Available Now",
    hourlyRate: 0,
    profileSlug: "",
  },

  // 2. Personal Information
  personalInfo: {
    email: "",
    phone: "",
    country: "",
    city: "",
    state: "",
    postalCode: "",
    timezone: "UTC",
    address: "",
  },

  // 3. Professional Details
  professionalDetails: {
    yearsOfExperience: "",
    summary: "",
    employmentHistory: [],
    education: [],
    certifications: [],
  },

  // 4. Skills & Languages
  skillsAndLanguages: {
    maxSkills: 20,
    skills: [],
    suggestedSkills: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Figma",
      "Docker",
      "AWS",
    ],
    languages: [],
  },

  // 5. Portfolio Preview Items
  portfolioProjects: [],

  // 6. Account Security & Sessions
  security: {
    activeSessions: [
      {
        id: "sess-current",
        device: "Current Device",
        browser: "Web Browser",
        location: "Current Session",
        ipAddress: "127.0.0.1",
        lastActive: "Active now",
        isCurrent: true,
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
