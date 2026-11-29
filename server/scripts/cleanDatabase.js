const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "../.env") });

const User = require("../models/User");
const Gig = require("../models/Gig");
const Order = require("../models/Order");
const Review = require("../models/Review");
const Payment = require("../models/Payment");
const Report = require("../models/Report");
const AdminAuditLog = require("../models/AdminAuditLog");
const Category = require("../models/Category");

const OFFICIAL_CATEGORIES = [
  {
    name: "Web Development",
    slug: "web-development",
    icon: "Code",
    description: "Full-stack web applications, custom platforms, Next.js, React, and frontend systems",
  },
  {
    name: "Graphics and Design",
    slug: "graphics-design",
    icon: "Palette",
    description: "Enterprise UI/UX systems, product design, brand identity & Figma architectures",
  },
  {
    name: "Writing and Translation",
    slug: "writing-translation",
    icon: "PenLine",
    description: "Engineering documentation, whitepapers, developer advocacy & technical copy",
  },
  {
    name: "Digital Marketing",
    slug: "digital-marketing",
    icon: "TrendingUp",
    description: "Technical SEO audits, growth engineering & programmatic content distribution",
  },
  {
    name: "Video and Animation",
    slug: "video-animation",
    icon: "Video",
    description: "3D product renders, interactive motion graphics & executive video editing",
  },
  {
    name: "Data and AI",
    slug: "data-ai",
    icon: "Cpu",
    description: "LLM fine-tuning, RAG pipelines, agentic workflows & machine learning models",
  },
  {
    name: "Programming and Technology",
    slug: "programming-technology",
    icon: "Terminal",
    description: "Backend architectures, REST APIs, microservices, cloud infrastructure & smart contracts",
  },
  {
    name: "Business",
    slug: "business",
    icon: "Briefcase",
    description: "Operations consulting, financial modeling, marketplace auditing & compliance",
  },
];

const cleanDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/gig_marketplace";
    console.log("[Clean DB] Connecting to MongoDB...");
    await mongoose.connect(mongoUri);
    console.log("[Clean DB] Connected successfully.");

    const adminEmail = (process.env.ADMIN_EMAIL || "azadbharati802223@gmail.com").toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD || "AzadSecureAdminPass2026!";
    const adminName = process.env.ADMIN_NAME || "Azad Bharti (Platform Owner)";

    // 1. Purge all non-superadmin users
    const userResult = await User.deleteMany({ email: { $ne: adminEmail } });
    console.log(`[Clean DB] Removed ${userResult.deletedCount} demo/unauthorized user accounts.`);

    // 2. Ensure Super Admin exists
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      admin = await User.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: "admin",
        status: "active",
        isVerified: true,
      });
      console.log(`[Clean DB] Super Admin created: ${adminEmail}`);
    } else {
      admin.name = adminName;
      admin.role = "admin";
      admin.status = "active";
      admin.isVerified = true;
      await admin.save();
      console.log(`[Clean DB] Super Admin verified: ${adminEmail}`);
    }

    // 3. Purge Gigs
    const gigResult = await Gig.deleteMany({});
    console.log(`[Clean DB] Removed ${gigResult.deletedCount} demo gigs.`);

    // 4. Purge Orders
    const orderResult = await Order.deleteMany({});
    console.log(`[Clean DB] Removed ${orderResult.deletedCount} demo orders.`);

    // 5. Purge Reviews
    const reviewResult = await Review.deleteMany({});
    console.log(`[Clean DB] Removed ${reviewResult.deletedCount} demo reviews.`);

    // 6. Purge Payments
    const paymentResult = await Payment.deleteMany({});
    console.log(`[Clean DB] Removed ${paymentResult.deletedCount} demo payments.`);

    // 7. Purge Reports
    const reportResult = await Report.deleteMany({});
    console.log(`[Clean DB] Removed ${reportResult.deletedCount} demo reports.`);

    // 8. Reset Audit Logs with a single system initialization entry
    await AdminAuditLog.deleteMany({});
    await AdminAuditLog.create({
      action: "PLATFORM_INITIALIZED",
      performedBy: admin._id,
      adminName: admin.name,
      adminEmail: admin.email,
      targetResource: "System",
      details: "Marketplace initialized into organic state. All demo fixtures pruned.",
      status: "success",
    });
    console.log("[Clean DB] Reset Admin Audit Logs with single initialization entry.");

    // 9. Sync the 8 official categories
    await Category.deleteMany({ slug: { $nin: OFFICIAL_CATEGORIES.map((c) => c.slug) } });
    for (const cat of OFFICIAL_CATEGORIES) {
      const exists = await Category.findOne({ slug: cat.slug });
      if (!exists) {
        await Category.create(cat);
      }
    }
    console.log(`[Clean DB] Verified exact 8 official marketplace categories.`);

    console.log("==========================================");
    console.log("MARKETPLACE DATABASE FULLY CLEANED & ORGANIC");
    console.log(`Super Admin : ${adminEmail}`);
    console.log(`Gigs        : 0 (Awaiting real freelancer creation)`);
    console.log(`Orders      : 0 (Awaiting real client orders)`);
    console.log(`Categories  : 8 Official`);
    console.log("==========================================");

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("[Clean DB Error]", err.message);
    process.exit(1);
  }
};

cleanDatabase();
