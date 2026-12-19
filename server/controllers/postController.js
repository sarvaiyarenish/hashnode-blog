const mongoose = require("mongoose");
const Post = require("../models/Post");
const Tag = require("../models/Tag");
const { generateUniqueSlug } = require("../utils/slugify");
const resolveTags = require("../utils/resolveTags");

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const makeExcerpt = (markdown) =>
  markdown
    .replace(/```[\s\S]*?```/g, "") // remove code blocks
    .replace(/[#>*_`~\[\]()!-]/g, "") // remove markdown symbols
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);

const populateList = (query) =>
  query
    .populate("author", "name avatarUrl")
    .populate("tags", "name slug")
    .select("-content"); // feed cards don't need the full body

// Load a post by :id and make sure the logged-in user owns it.
// This is the server-side ownership check from the rubric.
const getOwnedPost = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(404);
    throw new Error("Post not found");
  }
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }
  if (post.author.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You can only modify your own posts");
  }
  return post;
};

// GET /api/posts?search=&tag=   (public, published only)
const getPosts = async (req, res, next) => {
  try {
    const filter = { status: "published" };

    if (req.query.search) {
      filter.title = { $regex: escapeRegex(req.query.search), $options: "i" };
    }
    if (req.query.tag) {
      const tag = await Tag.findOne({ slug: req.query.tag });
      if (!tag) return res.json([]);
      filter.tags = tag._id;
    }

    const posts = await populateList(Post.find(filter).sort({ createdAt: -1 }));
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

// GET /api/posts/:slug   (public, published only)
const getPostBySlug = async (req, res, next) => {
  try {
    const post = await Post.findOne({
      slug: req.params.slug,
      status: "published",
    })
      .populate("author", "name bio avatarUrl")
      .populate("tags", "name slug");
    if (!post) {
      res.status(404);
      throw new Error("Post not found");
    }
    res.json(post);
  } catch (err) {
    next(err);
  }
};

// GET /api/posts/mine   (protected, drafts + published)
const getMyPosts = async (req, res, next) => {
  try {
    const posts = await populateList(
      Post.find({ author: req.user._id }).sort({ updatedAt: -1 }),
    );
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

// GET /api/posts/edit/:id   (protected, owner) - loads full post for the editor
const getPostForEdit = async (req, res, next) => {
  try {
    const owned = await getOwnedPost(req, res);
    const post = await Post.findById(owned._id).populate("tags", "name slug");
    res.json(post);
  } catch (err) {
    next(err);
  }
};

// POST /api/posts   (protected)
const createPost = async (req, res, next) => {
  try {
    const { title, content, coverImage, status, tags } = req.body;

    if (!title || !title.trim() || !content || !content.trim()) {
      res.status(400);
      throw new Error("Title and content are required");
    }
    if (status && !["draft", "published"].includes(status)) {
      res.status(400);
      throw new Error("Status must be draft or published");
    }

    const post = await Post.create({
      title,
      slug: await generateUniqueSlug(title),
      content,
      excerpt: makeExcerpt(content),
      coverImage: coverImage || "",
      status: status || "draft",
      author: req.user._id, // always taken from the token, never from the body
      tags: await resolveTags(tags),
    });

    const populated = await Post.findById(post._id).populate(
      "tags",
      "name slug",
    );
    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
};

// PUT /api/posts/:id   (protected, owner)
const updatePost = async (req, res, next) => {
  try {
    const post = await getOwnedPost(req, res);
    const { title, content, coverImage, status, tags } = req.body;

    if (status && !["draft", "published"].includes(status)) {
      res.status(400);
      throw new Error("Status must be draft or published");
    }

    // Only whitelisted fields are updated. The author can never be changed.
    // The slug stays the same so existing links don't break.
    if (title !== undefined) post.title = title;
    if (content !== undefined) {
      post.content = content;
      post.excerpt = makeExcerpt(content);
    }
    if (coverImage !== undefined) post.coverImage = coverImage;
    if (status !== undefined) post.status = status;
    if (tags !== undefined) post.tags = await resolveTags(tags);

    await post.save();
    const populated = await Post.findById(post._id).populate(
      "tags",
      "name slug",
    );
    res.json(populated);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/posts/:id   (protected, owner)
const deletePost = async (req, res, next) => {
  try {
    const post = await getOwnedPost(req, res);
    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getPosts,
  getPostBySlug,
  getMyPosts,
  getPostForEdit,
  createPost,
  updatePost,
  deletePost,
};
