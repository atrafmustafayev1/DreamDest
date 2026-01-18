const express = require("express");
const Blog = require("../models/Blog");
const router = express.Router();

/* CREATE BLOG */
router.post("/", async (req, res) => {
  try {
    const { destination, description, travelCost, image } = req.body;
    const blog = await Blog.create({ destination, description, travelCost, image });
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* GET ALL BLOGS */
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }); // latest first
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
