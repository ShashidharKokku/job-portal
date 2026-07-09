// pages/JobDetails.js
// Shows full details of a single job + an "Apply" button.
// Demonstrates: useParams (dynamic routing), useContext, fetch (GET + POST),
// conditional rendering, protected action (must be logged in to apply).
import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const API_URL = process.env.REACT_APP_API_URL || "https://job-portal-backend-potl.onrender.com";

const JobDetails = () => {
  const { id } = useParams(); // grabs the ":id" part from the URL, e.g. /jobs/123
  const { isAuthenticated, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [applyMessage, setApplyMessage] = useState({ type: "", text: "" });
  const [applying, setApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  // Fetch the job details whenever the "id" in the URL changes
  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_URL}/jobs/${id}`);
        const data = await response.json();

        if (response.ok) {
          setJob(data);
        } else {
          setError(data.message || "Job not found.");
        }
      } catch (err) {
        setError("Server not reachable. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleApply = async () => {
    // Guard clause: if not logged in, send them to the login page first
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    setApplying(true);
    setApplyMessage({ type: "", text: "" });

    try {
      const response = await fetch(`${API_URL}/applications/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Attach the JWT token so the backend knows who is applying
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setApplyMessage({ type: "success", text: "Applied successfully!" });
        setHasApplied(true);
      } else {
        // This also covers the "duplicate application" case from the backend
        setApplyMessage({ type: "error", text: data.message || "Could not apply." });
      }
    } catch (err) {
      setApplyMessage({ type: "error", text: "Server not reachable. Please try again later." });
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <p className="loading-text">Loading job details...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (!job) return null;

  return (
    <div className="job-details-page">
      <div className="job-details-card">
        <div className="job-details-header">
          <div>
            <h2>{job.title}</h2>
            <p className="job-company">{job.company}</p>
          </div>
          <span className={`job-type-badge job-type-${job.type.replace(/\s/g, "")}`}>
            {job.type}
          </span>
        </div>

        <div className="job-meta">
          <span>📍 {job.location}</span>
          <span>💰 {job.salary}</span>
          <span>📅 Posted on {new Date(job.postedDate).toLocaleDateString()}</span>
        </div>

        <h3>Job Description</h3>
        <p>{job.description}</p>

        {job.requirements && job.requirements.length > 0 && (
          <>
            <h3>Requirements</h3>
            <ul className="requirements-list">
              {job.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </>
        )}

        {/* Conditional message after applying */}
        {applyMessage.text && (
          <p className={applyMessage.type === "success" ? "success-text" : "error-text"}>
            {applyMessage.text}
          </p>
        )}

        <button
          className="btn-apply"
          onClick={handleApply}
          disabled={applying || hasApplied}
        >
          {hasApplied ? "Applied ✓" : applying ? "Applying..." : "Apply Now"}
        </button>

        {!isAuthenticated && (
          <p className="hint-text">You need to log in before applying for this job.</p>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
