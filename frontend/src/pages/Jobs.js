// pages/Jobs.js
// Displays all jobs with search + filter functionality.
// Demonstrates: useState, useEffect (with dependencies), fetch with query params,
// controlled form inputs, conditional rendering.
import React, { useState, useEffect } from "react";
import JobCard from "../components/JobCard";

const API_URL = process.env.REACT_APP_API_URL || "https://job-portal-backend-potl.onrender.com";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Separate state for each filter/search field
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");

  // This useEffect re-runs whenever search, location, or type changes.
  // That's how "live" search & filtering works here — every keystroke
  // (or dropdown change) triggers a new fetch to the backend with query params.
  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      setError("");

      try {
        // Build the query string dynamically based on active filters
        const params = new URLSearchParams();
        if (search) params.append("search", search);
        if (location) params.append("location", location);
        if (type) params.append("type", type);

        const response = await fetch(`${API_URL}/jobs?${params.toString()}`);
        const data = await response.json();

        if (response.ok) {
          setJobs(data);
        } else {
          setError("Could not load jobs.");
        }
      } catch (err) {
        setError("Server not reachable. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    // Small debounce so we don't fire a request on every single keystroke
    const timer = setTimeout(fetchJobs, 400);
    return () => clearTimeout(timer); // cleanup: cancel the previous timer
  }, [search, location, type]);

  const handleClearFilters = () => {
    setSearch("");
    setLocation("");
    setType("");
  };

  return (
    <div className="jobs-page">
      <h2>All Jobs</h2>

      {/* ----- Search & Filter Bar ----- */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by job title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="filter-input"
        />

        <input
          type="text"
          placeholder="Filter by location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="filter-input"
        />

        <select value={type} onChange={(e) => setType(e.target.value)} className="filter-select">
          <option value="">All Job Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
          <option value="Contract">Contract</option>
        </select>

        <button className="btn-clear" onClick={handleClearFilters}>
          Clear Filters
        </button>
      </div>

      {/* ----- Job Listings ----- */}
      {loading && <p className="loading-text">Loading jobs...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <div className="job-grid">
          {jobs.length > 0 ? (
            jobs.map((job) => <JobCard key={job._id} job={job} />)
          ) : (
            <p>No jobs match your search criteria.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Jobs;
