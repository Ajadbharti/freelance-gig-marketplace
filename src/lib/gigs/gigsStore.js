import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");
const GIGS_FILE = path.join(DATA_DIR, "gigs.json");

function ensureDirectory() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadGigs() {
  ensureDirectory();
  try {
    if (fs.existsSync(GIGS_FILE)) {
      const content = fs.readFileSync(GIGS_FILE, "utf-8");
      return JSON.parse(content || "[]");
    }
  } catch (err) {
    console.error("Error reading gigs file:", err.message);
  }
  return [];
}

export function saveGigs(gigs) {
  ensureDirectory();
  try {
    fs.writeFileSync(GIGS_FILE, JSON.stringify(gigs, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving gigs file:", err.message);
  }
}

export function createStoreGig(gigData) {
  const gigs = loadGigs();
  const newGig = {
    id: gigData.id || "gig-" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
    _id: gigData._id || "gig-" + Date.now().toString(36),
    title: gigData.title,
    category: gigData.category,
    subcategory: gigData.subcategory || "",
    serviceType: gigData.serviceType || "Custom Specification",
    description: gigData.description || gigData.detailedDescription || "",
    shortDescription: gigData.shortDescription || "",
    price: Number(gigData.price) || 25,
    deliveryDays: Number(gigData.deliveryDays) || 3,
    revisions: gigData.revisions || 2,
    tier: gigData.tier || "VERIFIED",
    image:
      gigData.image ||
      gigData.coverImage ||
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    coverImage: gigData.coverImage || gigData.image || "",
    skills: Array.isArray(gigData.skills) ? gigData.skills : [],
    tags: Array.isArray(gigData.tags) ? gigData.tags : (gigData.searchTags || []),
    status: gigData.status || "pending", // Strict rule: Pending administrator approval
    freelancerId: gigData.freelancerId || gigData.freelancer?.id || "",
    freelancer: gigData.freelancer || {
      name: gigData.freelancerName || "Specialist",
      email: gigData.freelancerEmail || "",
      avatar: gigData.freelancerAvatar || "",
    },
    packages: gigData.packages || {},
    rating: 0,
    reviewsCount: 0,
    ordersCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  gigs.unshift(newGig);
  saveGigs(gigs);
  return newGig;
}

export function getApprovedGigsFromStore(filters = {}) {
  const gigs = loadGigs();
  return gigs.filter((g) => g.status === "approved" || g.status === "published");
}

export function getFreelancerGigsFromStore(freelancerIdentifier) {
  if (!freelancerIdentifier) return [];
  const clean = String(freelancerIdentifier).toLowerCase().trim();
  const gigs = loadGigs();
  return gigs.filter((g) => {
    const fId = String(g.freelancerId || "").toLowerCase();
    const fEmail = String(g.freelancer?.email || "").toLowerCase();
    return fId === clean || fEmail === clean;
  });
}

export function updateStoreGig(id, updates) {
  const gigs = loadGigs();
  const index = gigs.findIndex((g) => g.id === id || g._id === id);
  if (index === -1) return null;
  gigs[index] = {
    ...gigs[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  saveGigs(gigs);
  return gigs[index];
}

export function deleteStoreGig(id) {
  const gigs = loadGigs();
  const filtered = gigs.filter((g) => g.id !== id && g._id !== id);
  saveGigs(filtered);
  return true;
}
