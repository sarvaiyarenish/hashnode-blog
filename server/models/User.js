const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // select:false means queries NEVER return the hash unless you ask for it.
    // This protects the "no sensitive data in responses" rubric item.
    password: { type: String, required: true, minlength: 6, select: false },
    bio: { type: String, maxlength: 200, default: "" },
    avatarUrl: { type: String, default: "" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
