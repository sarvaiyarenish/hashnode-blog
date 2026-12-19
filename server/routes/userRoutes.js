const express = require("express");
const {
  getProfile,
  updateProfile,
  changePassword,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// /me routes must come before /:id, otherwise "me" is read as an id
router.put("/me", protect, updateProfile);
router.put("/me/password", protect, changePassword);
router.get("/:id", getProfile);

module.exports = router;
