const Tag = require("../models/Tag");
const Post = require("../models/Post");

// GET /api/tags  -> all tags with the number of PUBLISHED posts using each
const getTags = async (req, res, next) => {
  try {
    const tags = await Tag.aggregate([
      {
        $lookup: {
          from: "posts",
          let: { tagId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $in: ["$$tagId", "$tags"] },
                    { $eq: ["$status", "published"] },
                  ],
                },
              },
            },
            { $count: "n" },
          ],
          as: "counted",
        },
      },
      {
        $project: {
          name: 1,
          slug: 1,
          count: { $ifNull: [{ $arrayElemAt: ["$counted.n", 0] }, 0] },
        },
      },
      { $match: { count: { $gt: 0 } } },
      { $sort: { count: -1, name: 1 } },
    ]);
    res.json(tags);
  } catch (err) {
    next(err);
  }
};

// GET /api/tags/:slug/posts  -> published posts under a tag
const getPostsByTag = async (req, res, next) => {
  try {
    const tag = await Tag.findOne({ slug: req.params.slug });
    if (!tag) {
      res.status(404);
      throw new Error("Tag not found");
    }
    const posts = await Post.find({ tags: tag._id, status: "published" })
      .sort({ createdAt: -1 })
      .populate("author", "name avatarUrl")
      .populate("tags", "name slug")
      .select("-content");
    res.json({ tag, posts });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTags, getPostsByTag };
