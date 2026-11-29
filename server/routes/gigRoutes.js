const express = require("express");
const router = express.Router();
const {
  createGig,
  getApprovedGigs,
  getMyGigs,
  getGigById,
  updateGig,
  deleteGig,
} = require("../controllers/gigController");
const { protect, authorize } = require("../middleware/auth");

// Public endpoints
router.get("/", getApprovedGigs);

// Private endpoints (Freelancer or Admin)
router.post("/", protect, authorize("freelancer", "admin"), createGig);
router.get("/me", protect, authorize("freelancer", "admin"), getMyGigs);

// Single gig operations
router.get("/:id", getGigById);
router.put("/:id", protect, authorize("freelancer", "admin"), updateGig);
router.delete("/:id", protect, authorize("freelancer", "admin"), deleteGig);

module.exports = router;
