const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// 🔹 Get all posts (public feed)
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find({ isHidden: false })
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// 🔹 Create a new anonymous post
router.post("/", async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || content.trim().length < 3) {
      return res.status(400).json({ error: "Post too short" });
    }

    const newPost = new Post({ content });
    await newPost.save();

    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: "Failed to create post" });
  }
});

// 🔹 React to a post
router.post("/:id/react", async (req, res) => {
  const { type } = req.body;

  if (!["heart", "shock", "sad"].includes(type)) {
    return res.status(400).json({ error: "Invalid reaction" });
  }

  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    post.reactions[type]++;
    await post.save();

    res.json(post.reactions);
  } catch (err) {
    res.status(500).json({ error: "Reaction failed" });
  }
});

module.exports = router;