// components/JobCard.js
// A reusable "presentational" component that displays a single job summary.
// Demonstrates: Props (data passed down from parent components).
import React from "react";
import { Link } from "react-router-dom";

// "job" is a prop passed in by whichever page renders this card (Home, Jobs, etc.)
const JobCard = ({ job }) => {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3>{job.title}</h3>
        <span className={`job-type-badge job-type-${job.type.replace(/\s/g, "")}`}>
          {job.type}
        </span>
      </div>

      <p className="job-company">{job.company}</p>

      <div className="job-meta">
        <span>📍 {job.location}</span>
        <span>💰 {job.salary}</span>
      </div>

      <p className="job-description-preview">
        {/* Show only a short preview of the description on the card */}
        {job.description.length > 100
          ? job.description.substring(0, 100) + "..."
          : job.description}
      </p>

      <Link to={`/jobs/${job._id}`} className="btn-view-details">
        View Details
      </Link>
    </div>
  );
};

export default JobCard;
