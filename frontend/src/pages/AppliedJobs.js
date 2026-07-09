// pages/AppliedJobs.js
// Protected page — shows all jobs the logged-in user has applied for.
// Demonstrates: useContext, fetch with Authorization header, conditional rendering.
import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const API_URL = process.env.REACT_APP_API_URL || "https://job-portal-backend-potl.onrender.com";

const AppliedJobs = () => {
  const { token } = useContext(AuthContext);

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const response = await fetch(`${API_URL}/applications/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setApplications(data);
        } else {
          setError(data.message || "Could not load applied jobs.");
        }
      } catch (err) {
        setError("Server not reachable. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchAppliedJobs();
  }, [token]);

  return (
    <div className="applied-jobs-page">
      <h2>My Applied Jobs</h2>

      {loading && <p className="loading-text">Loading your applications...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <>
          {applications.length === 0 ? (
            <div className="empty-state">
              <p>You haven't applied to any jobs yet.</p>
              <Link to="/jobs" className="btn-view-details">
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="applied-jobs-list">
              {applications.map((app) => (
                <div key={app._id} className="applied-job-item">
                  <div>
                    <h3>{app.job?.title}</h3>
                    <p className="job-company">{app.job?.company}</p>
                    <span className="job-meta-inline">📍 {app.job?.location}</span>
                  </div>

                  <div className="applied-job-status">
                    <span className={`status-badge status-${app.status.replace(/\s/g, "")}`}>
                      {app.status}
                    </span>
                    <p className="applied-date">
                      Applied on {new Date(app.appliedDate).toLocaleDateString()}
                    </p>
                    <Link to={`/jobs/${app.job?._id}`} className="btn-view-details">
                      View Job
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AppliedJobs;
