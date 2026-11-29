/**
 * Default Configuration & Schema for Admin Settings Page
 */

export const SETTINGS_NAV_ITEMS = [
  {
    id: "general",
    label: "General Settings",
    icon: "Sliders",
    description: "Platform identity, branding, language & timezone",
  },
  {
    id: "marketplace",
    label: "Marketplace Settings",
    icon: "ShoppingBag",
    description: "Registration gates, publishing & limits",
  },
  {
    id: "commission",
    label: "Commission & Fees",
    icon: "Percent",
    description: "Platform cut, service fees & earnings preview",
  },
  {
    id: "orders",
    label: "Order Settings",
    icon: "Package",
    description: "Delivery reminders, revisions & dispute policies",
  },
  {
    id: "payments",
    label: "Payment Settings",
    icon: "DollarSign",
    description: "Demo sandbox mode, escrow terms & gateways",
  },
  {
    id: "users",
    label: "User & Account Settings",
    icon: "Users",
    description: "Verification gates, suspension & security rules",
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: "Bell",
    description: "Admin alerts for gigs, disputes & registrations",
  },
  {
    id: "security",
    label: "Security",
    icon: "Shield",
    description: "Session timeouts, 2FA enforcement & login limits",
  },
  {
    id: "maintenance",
    label: "Maintenance Mode",
    icon: "AlertTriangle",
    description: "Emergency outage gates & scheduled downtime",
    isDestructive: true,
  },
];

export const LANGUAGES_OPTIONS = [
  { value: "en-US", label: "English (United States)" },
  { value: "en-GB", label: "English (United Kingdom)" },
  { value: "es-ES", label: "Spanish (Español)" },
  { value: "fr-FR", label: "French (Français)" },
  { value: "de-DE", label: "German (Deutsch)" },
  { value: "ja-JP", label: "Japanese (日本語)" },
];

export const TIMEZONES_OPTIONS = [
  { value: "UTC", label: "UTC (Coordinated Universal Time)" },
  { value: "America/New_York", label: "America/New_York (EST/EDT, UTC-5)" },
  { value: "America/Los_Angeles", label: "America/Los_Angeles (PST/PDT, UTC-8)" },
  { value: "Europe/London", label: "Europe/London (GMT/BST, UTC+0)" },
  { value: "Europe/Berlin", label: "Europe/Berlin (CET/CEST, UTC+1)" },
  { value: "Asia/Kolkata", label: "Asia/Kolkata (IST, UTC+5:30)" },
  { value: "Asia/Tokyo", label: "Asia/Tokyo (JST, UTC+9)" },
  { value: "Australia/Sydney", label: "Australia/Sydney (AEST, UTC+10)" },
];

export const CURRENCIES_OPTIONS = [
  { value: "USD", label: "USD - United States Dollar ($)", symbol: "$" },
  { value: "EUR", label: "EUR - Euro (€)", symbol: "€" },
  { value: "GBP", label: "GBP - British Pound Sterling (£)", symbol: "£" },
  { value: "CAD", label: "CAD - Canadian Dollar (C$)", symbol: "C$" },
  { value: "AUD", label: "AUD - Australian Dollar (A$)", symbol: "A$" },
];

export const DEFAULT_SETTINGS = {
  general: {
    platformName: "GigMarket",
    logoUrl: "/images/gigmarket-logo.png",
    description:
      "The premier on-demand freelance gig marketplace connecting high-growth startups and enterprises with vetted top 1% engineering, design, and AI specialists.",
    supportEmail: "support@gigmarket.com",
    contactPhone: "+1 (888) 444-4447",
    contactAddress: "100 Montgomery St, Suite 1800, San Francisco, CA 94104",
    defaultLanguage: "en-US",
    timezone: "UTC",
  },
  marketplace: {
    enableUserRegistration: true,
    enableFreelancerRegistration: true,
    enableGigPublishing: true,
    defaultCurrency: "USD",
    featuredGigsLimit: 12,
    maxPortfolioProjects: 10,
  },
  commission: {
    platformCommissionPercent: 15,
    minPlatformFee: 2.5,
    clientServiceFeePercent: 3.0,
    clientFlatServiceFee: 2.0,
  },
  orders: {
    deliveryReminderHours: 24,
    allowedRevisionsDefault: 3,
    cancellationGraceMinutes: 120, // 2 hours
    autoCompleteDays: 3, // Auto-completes 3 days after delivery if client takes no action
    disputeMediationWindowHours: 48,
  },
  payments: {
    isDemoPaymentMode: true,
    escrowHoldDaysStandard: 14,
    escrowHoldDaysTopRated: 7,
    supportedDemoMethods: [
      { id: "mock_card", label: "Mock Credit / Debit Card (Visa, MC, Amex)", enabled: true },
      { id: "mock_paypal", label: "Mock PayPal One-Click Checkout", enabled: true },
      { id: "mock_escrow", label: "Mock Escrow Account Balance", enabled: true },
      { id: "mock_crypto", label: "Mock Crypto Escrow (USDC)", enabled: false },
    ],
    gateways: [
      {
        id: "stripe",
        name: "Stripe Connect Marketplace",
        status: "Planned Roadmap",
        tag: "Recommended",
        description:
          "Automated instant onboarding, 135+ currencies, KYC checks, and custom transfer schedules.",
      },
      {
        id: "paypal",
        name: "PayPal Marketplace & Hyperwallet",
        status: "Planned Roadmap",
        tag: "Secondary",
        description:
          "Global customer reach with seamless multi-currency client funding and direct PayPal wallet disbursements.",
      },
      {
        id: "escrow_com",
        name: "Escrow.com API Enterprise",
        status: "Exploratory",
        tag: "High Value",
        description:
          "Regulated tier-1 milestone protection for enterprise contracts exceeding $10,000.",
      },
    ],
  },
  users: {
    requireEmailVerification: true,
    requireIdForTopRated: true,
    requirePhoneVerification: false,
    suspensionThresholdCancellations: 3,
    suspensionThresholdReports: 2,
    passwordMinLength: 8,
    requireSpecialChar: true,
    requireUppercase: true,
    adminAccountInfo: {
      name: "Alex Sterling",
      email: "superadmin@gigmarket.com",
      role: "Super Administrator (Root)",
      mfaEnabled: true,
      lastLogin: "Today at 09:42 AM PST (San Francisco, CA)",
    },
  },
  notifications: {
    notifyNewUserRegistration: true,
    notifyNewGigSubmission: true,
    notifyGigApprovalRequests: true,
    notifyNewOrders: true,
    notifyPaymentUpdates: true,
    notifyReportedReviews: true,
    notifySecurityAlerts: true,
  },
  security: {
    sessionTimeoutMinutes: 60,
    maxFailedLoginAttempts: 5,
    lockoutDurationMinutes: 15,
    passwordResetTokenExpiryHours: 1,
    auditLogRetentionDays: 180,
    enforce2faAdmins: true,
  },
  maintenance: {
    isMaintenanceMode: false,
    maintenanceMessage:
      "GigMarket is currently undergoing scheduled platform upgrades and database performance optimizations. All client escrows and active orders remain secure. We will be back online shortly.",
    expectedReturnTime: "Approximately 45 minutes",
  },
};
