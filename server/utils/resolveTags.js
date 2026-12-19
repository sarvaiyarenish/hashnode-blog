const Tag = require("../models/Tag");
const { slugify } = require("./slugify");

// Takes ["JavaScript", "mongodb"] and returns Tag ObjectIds,
// creating any tags that don't exist yet.
const resolveTags = async (names = []) => {
  const clean = [
    ...new Set(
      names
        .filter((n) => typeof n === "string")
        .map((n) => n.trim().toLowerCase())
        .filter(Boolean)
        .map((n) => n.slice(0, 30)),
    ),
  ].slice(0, 5); // max 5 tags per post

  const ids = [];
  for (const name of clean) {
    const tag = await Tag.findOneAndUpdate(
      { name },
      { $setOnInsert: { name, slug: slugify(name) } },
      { upsert: true, new: true },
    );
    ids.push(tag._id);
  }
  return ids;
};

module.exports = resolveTags;
