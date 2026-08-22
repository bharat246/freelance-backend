const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  getProfile,
  updateProfile,
  changePassword,
} = require("../controllers/userController");

// =====================
// Get Logged In User
// =====================

router.get(
  "/profile",
  auth,
  getProfile
);

// =====================
// Update Profile
// =====================

router.put(
  "/profile",
  auth,
  updateProfile
);

// =====================
// Change Password
// =====================

router.put(
  "/change-password",
  auth,
  changePassword
);

module.exports = router;