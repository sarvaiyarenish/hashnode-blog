const Post = require("../models/Post");

// "Building a REST API!" -> "building-a-rest-api"
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // drop punctuation
    .replace(/\s+/g, "-") // spaces -> hyphens
    .replace(/-+/g, "-") // collapse repeated hyphens
    .replace(/^-|-$/g, ""); // trim hyphens at the ends

// Slugs must be unique, so add a random suffix if one already exists
const generateUniqueSlug = async (title) => {
  const base = slugify(title) || "post";
  let slug = base;
  while (await Post.exists({ slug })) {
    slug = `${base}-${Math.random().toString(36).slice(2, 7)}`;
  }
  return slug;
};

module.exports = { slugify, generateUniqueSlug };
