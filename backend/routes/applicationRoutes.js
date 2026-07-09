// routes/applicationRoutes.js
// Handles: Apply for a job, Get applied jobs for the logged-in user
const express = require("express");
const Application = require("../models/Application");
const Job = require("../models/Job");
const auth = require("../middleware/auth");

const router = express.Router();

// @route   POST /api/applications/:jobId
// @desc    Apply for a job (protected route — user must be logged in)
router.post("/:jobId", auth, async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.userId; // set by the auth middleware

    // Make sure the job actually exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found." });
    }

    // Prevent duplicate applications — check if one already exists
    const existingApplication = await Application.findOne({
      user: userId,
      job: jobId,
    });

    if (existingApplication) {
      return res.status(400).json({ message: "You have already applied for this job." });
    }

    const application = await Application.create({
      user: userId,
      job: jobId,
    });

    res.status(201).json({
      message: "Application submitted successfully.",
      application,
    });
  } catch (error) {
    console.error(error);
    // Handles the rare race-condition case caught by the unique index
    if (error.code === 11000) {
      return res.status(400).json({ message: "You have already applied for this job." });
    }
    res.status(500).json({ message: "Server error while applying for the job." });
  }
});

// @route   GET /api/applications/my
// @desc    Get all jobs the logged-in user has applied for
router.get("/my", auth, async (req, res) => {
  try {
    // "populate" replaces the job ObjectId with the actual job document,
    // so the frontend gets full job details in one request.
    const applications = await Application.find({ user: req.userId })
      .populate("job")
      .sort({ appliedDate: -1 });

    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching applied jobs." });
  }
});

module.exports = router;
