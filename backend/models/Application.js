// models/Application.js
// Mongoose schema for the "applications" collection.
// This is a "join" collection connecting a User to a Job they applied for.
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to the User model
      required: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job", // reference to the Job model
      required: true,
    },
    status: {
      type: String,
      enum: ["Applied", "Under Review", "Rejected", "Selected"],
      default: "Applied",
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent the same user from applying to the same job twice at the
// database level too (extra safety on top of the check in the route).
applicationSchema.index({ user: 1, job: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);
