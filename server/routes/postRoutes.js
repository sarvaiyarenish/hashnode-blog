const express = require("express");
const {
  getPosts,
  getPostBySlug,
  getMyPosts,
  getPostForEdit,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getPosts);
router.post("/", protect, createPost);

// IMPORTANT: /mine and /edit/:id must come BEFORE /:slug,
// otherwise Express treats the word "mine" as a slug.
router.get("/mine", protect, getMyPosts);
router.get("/edit/:id", protect, getPostForEdit);

router.get("/:slug", getPostBySlug);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

module.exports = router;
