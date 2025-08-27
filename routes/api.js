const express = require("express");
const University = require("../models/University");
const Testimonial = require("../models/Testimonial");
const Article = require("../models/Article");
const Lead = require("../models/Lead");

const router = express.Router();

// GET /search
router.get("/search", async (req, res) => {
  const { q } = req.query;
  const results = await University.find({ name: { $regex: q, $options: "i" } });
  res.json(results);
});

// GET /top-affordable
router.get("/top-affordable", async (req, res) => {
  const { stream } = req.query;
  const results = await University.find({ stream }).sort({ affordabilityIndex: 1 }).limit(5);
  res.json(results);
});

// GET /testimonials
router.get("/testimonials", async (req, res) => {
  const testimonials = await Testimonial.find();
  res.json(testimonials);
});

// GET /articles/recent
router.get("/articles/recent", async (req, res) => {
  const articles = await Article.find().sort({ date: -1 }).limit(5);
  res.json(articles);
});

// POST /lead
router.post("/lead", async (req, res) => {
  const lead = new Lead(req.body);
  await lead.save();
  res.json({ message: "Lead captured successfully!" });
});

module.exports = router;
