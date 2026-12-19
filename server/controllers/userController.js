const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Post = require("../models/Post");

// GET /api/users/:id  (public) -> profile + their PUBLISHED posts only
const getProfile = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(404);
      throw new Error("User not found");
    }
    // explicit select: email and password are never sent on a public profile
    const user = await User.findById(req.params.id).select(
      "name bio avatarUrl createdAt",
    );
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    const posts = await Post.find({ author: user._id, status: "published" })
      .sort({ createdAt: -1 })
      .populate("author", "name avatarUrl")
      .populate("tags", "name slug")
      .select("-content");
    res.json({ user, posts });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/me  (protected)
const updateProfile = async (req, res, next) => {
  try {
    const { name, bio, avatarUrl } = req.body;
    const user = await User.findById(req.user._id);

    if (name !== undefined) {
      if (!name.trim()) {
        res.status(400);
        throw new Error("Name cannot be empty");
      }
      user.name = name.trim();
    }
    if (bio !== undefined) user.bio = bio;
    if (avatarUrl !== undefined) user.avatarUrl = avatarUrl;

    await user.save(); // schema enforces bio max length
    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        avatarUrl: user.avatarUrl,
      },
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/me/password  (protected)
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      res.status(400);
      throw new Error(
        "Current password and a new password of at least 6 characters are required",
      );
    }
    const user = await User.findById(req.user._id).select("+password");
    if (!(await bcrypt.compare(currentPassword, user.password))) {
      res.status(401);
      throw new Error("Current password is incorrect");
    }
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: "Password updated" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfile, updateProfile, changePassword };
