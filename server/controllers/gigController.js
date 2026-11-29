const Gig = require("../models/Gig");
const User = require("../models/User");

// @desc    Create a new Gig (Freelancer only)
// @route   POST /api/gigs
// @access  Private (Freelancer)
exports.createGig = async (req, res) => {
  try {
    const {
      title,
      category,
      subcategory,
      serviceType,
      description,
      price,
      deliveryDays,
      revisions,
      packages,
      tags,
      skills,
      image,
      coverImage,
    } = req.body;

    // 1. Validation
    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Gig title is required." });
    }
    if (title.trim().length < 10) {
      return res.status(400).json({ error: "Gig title must be at least 10 characters long." });
    }
    if (!category || !category.trim()) {
      return res.status(400).json({ error: "Category is required." });
    }
    if (!description || !description.trim()) {
      return res.status(400).json({ error: "Gig description is required." });
    }

    // Determine baseline starting price (from basic package or direct price field)
    let finalPrice = Number(price);
    if (!finalPrice || finalPrice < 5) {
      if (packages && packages.basic && packages.basic.price) {
        finalPrice = Number(packages.basic.price);
      }
    }
    if (!finalPrice || finalPrice < 5) {
      finalPrice = 25; // Default standard starting tier minimum
    }

    // Determine delivery days
    let finalDeliveryDays = Number(deliveryDays);
    if (!finalDeliveryDays || finalDeliveryDays < 1) {
      if (packages && packages.basic && packages.basic.deliveryTime) {
        const parsed = parseInt(packages.basic.deliveryTime, 10);
        if (!isNaN(parsed) && parsed > 0) finalDeliveryDays = parsed;
      }
    }
    if (!finalDeliveryDays || finalDeliveryDays < 1) finalDeliveryDays = 3;

    // Determine revisions
    let finalRevisions = Number(revisions);
    if (isNaN(finalRevisions) || finalRevisions < 0) {
      if (packages && packages.basic && packages.basic.revisions) {
        const parsedRev = parseInt(packages.basic.revisions, 10);
        if (!isNaN(parsedRev)) finalRevisions = parsedRev;
        else finalRevisions = 2;
      } else {
        finalRevisions = 2;
      }
    }

    // Normalize tags
    const normalizedTags = Array.isArray(tags)
      ? tags.map((t) => String(t).trim()).filter(Boolean)
      : [];

    const normalizedSkills = Array.isArray(skills)
      ? skills.map((s) => String(s).trim()).filter(Boolean)
      : normalizedTags;

    const gigImage =
      coverImage ||
      image ||
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80";

    // 2. Persist to MongoDB with initial 'pending' status
    const gig = await Gig.create({
      title: title.trim(),
      freelancerId: req.user._id,
      category: category.trim(),
      serviceType: serviceType || subcategory || "Custom Specification",
      description: description.trim(),
      price: finalPrice,
      deliveryDays: finalDeliveryDays,
      revisions: finalRevisions,
      tier: "VERIFIED",
      image: gigImage,
      skills: normalizedSkills,
      tags: normalizedTags,
      status: "pending", // Strict rule: Newly created gigs must be pending admin review
      packages: packages || {},
    });

    res.status(201).json({
      success: true,
      gig,
      message: "Gig created successfully and submitted for administrator approval.",
    });
  } catch (error) {
    console.error("[Gig Creation Error]", error);
    res.status(500).json({ error: error.message || "Failed to create gig." });
  }
};

// @desc    Get all approved and published gigs (Marketplace feed)
// @route   GET /api/gigs
// @access  Public
exports.getApprovedGigs = async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, sort } = req.query;
    const filter = { status: { $in: ["approved", "published"] } };

    if (category && category !== "all" && category !== "All Categories") {
      filter.category = new RegExp(category, "i");
    }

    if (search && search.trim()) {
      const q = search.trim();
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { tags: { $in: [new RegExp(q, "i")] } },
      ];
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let query = Gig.find(filter).populate("freelancerId", "name email avatar title isVerified");

    if (sort === "lowest_price") {
      query = query.sort({ price: 1 });
    } else if (sort === "highest_price") {
      query = query.sort({ price: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const gigs = await query.exec();

    res.status(200).json({
      success: true,
      count: gigs.length,
      gigs,
    });
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to fetch gigs." });
  }
};

// @desc    Get gigs created by logged-in freelancer
// @route   GET /api/gigs/me
// @access  Private (Freelancer)
exports.getMyGigs = async (req, res) => {
  try {
    const gigs = await Gig.find({ freelancerId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: gigs.length,
      gigs,
    });
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to fetch freelancer gigs." });
  }
};

// @desc    Get single gig details by ID
// @route   GET /api/gigs/:id
// @access  Public
exports.getGigById = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate(
      "freelancerId",
      "name email avatar title bio hourlyRate isVerified"
    );

    if (!gig) {
      return res.status(404).json({ error: "Gig not found." });
    }

    res.status(200).json({
      success: true,
      gig,
    });
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to fetch gig." });
  }
};

// @desc    Update a gig (Owner only)
// @route   PUT /api/gigs/:id
// @access  Private (Freelancer)
exports.updateGig = async (req, res) => {
  try {
    let gig = await Gig.findById(req.params.id);
    if (!gig) {
      return res.status(404).json({ error: "Gig not found." });
    }

    // Ownership check
    if (gig.freelancerId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ error: "Not authorized to update this gig." });
    }

    gig = await Gig.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });

    res.status(200).json({
      success: true,
      gig,
      message: "Gig updated successfully.",
    });
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to update gig." });
  }
};

// @desc    Delete a gig (Owner only)
// @route   DELETE /api/gigs/:id
// @access  Private (Freelancer)
exports.deleteGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) {
      return res.status(404).json({ error: "Gig not found." });
    }

    // Ownership check
    if (gig.freelancerId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ error: "Not authorized to delete this gig." });
    }

    await gig.deleteOne();

    res.status(200).json({
      success: true,
      message: "Gig deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({ error: error.message || "Failed to delete gig." });
  }
};
