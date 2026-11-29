"use client";

export const USER_STATS = {
  totalUsers: 1,
  activeUsers: 1,
  suspendedUsers: 0,
  blockedUsers: 0,
  activePercentage: 100,
  userGrowth: "0% (Super Admin provisioned)",
};

export const ROLE_COUNTS = {
  all: 1,
  freelancers: 0,
  clients: 0,
};

export const INITIAL_USERS_DATA = [
  {
    id: "USR-0001",
    name: "Azad Bharti",
    email: "azadbharati802223@gmail.com",
    phone: "N/A",
    avatar: "",
    role: "Super Admin",
    status: "Active",
    registeredDate: "Nov 2026",
    lastActive: "Active Now",
    totalOrders: 0,
    totalVolume: "$0",
    rating: 5.0,
    profileCompletion: 100,
    location: "Global",
    title: "Super Admin (Platform Owner)",
    recentActivity: [
      { text: "Super Admin account initialized", time: "Just now" },
    ],
  },
];
