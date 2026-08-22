const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  createContract,
  getContracts,
  acceptContract,
  rejectContract,
  completeContract,
  addMilestone,
} = require("../controllers/contractController");

// Create Contract
router.post("/", auth, createContract);

// Get All Contracts
router.get("/", auth, getContracts);

// Accept Contract
router.put("/:id/accept", auth, acceptContract);

// Reject Contract
router.put("/:id/reject", auth, rejectContract);

// Complete Contract
router.put("/:id/complete", auth, completeContract);

// Add Milestone
router.put("/:id/milestone", auth, addMilestone);

module.exports = router;