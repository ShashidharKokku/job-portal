// routes/jobRoutes.js
// Handles: Get all jobs (with search/filter), Get single job
const express = require("express");
const Job = require("../models/Job");

const router = express.Router();

// @route   GET /api/jobs
// @desc    Get all jobs. Supports optional query params:
//          ?search=title keyword
//          &location=city
//          &type=Full-time
router.get("/", async (req, res) => {
  try {
    const { search, location, type } = req.query;

    // Build a MongoDB filter object dynamically based on what was sent.
    const filter = {};

    if (search) {
      // "i" makes the search case-insensitive; regex allows partial matches
      filter.title = { $regex: search, $options: "i" };
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (type) {
      filter.type = type;
    }

    // Sort newest jobs first
    const jobs = await Job.find(filter).sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching jobs." });
  }
});

// @route   GET /api/jobs/:id
// @desc    Get a single job by its ID
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found." });
    }

    res.json(job);
  } catch (error) {
    console.error(error);
    // If the id is not a valid Mongo ObjectId, this will also fail —
    // we treat that the same as "not found" from the client's perspective.
    res.status(404).json({ message: "Job not found." });
  }
});

module.exports = router;
