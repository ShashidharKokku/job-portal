// models/Job.js
// Mongoose schema for the "jobs" collection.
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    // Job type is restricted to a fixed set of values using "enum".
    type: {
      type: String,
      required: true,
      enum: ["Full-time", "Part-time", "Internship", "Remote", "Contract"],
    },
    salary: {
      type: String, // kept as a string so we can show ranges like "6-8 LPA"
      default: "Not disclosed",
    },
    description: {
      type: String,
      required: true,
    },
    requirements: {
      // A simple array of strings, e.g. ["React", "Node.js", "MongoDB"]
      type: [String],
      default: [],
    },
    postedDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Job", jobSchema);
