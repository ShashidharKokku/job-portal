// pages/Home.js
// Landing page: hero section + a few featured jobs.
// Demonstrates: useState, useEffect, fetch API calls, conditional rendering.
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";

const API_URL = process.env.REACT_APP_API_URL || "https://job-portal-backend-potl.onrender.com";

const Home = () => {
  // State to hold the featured jobs fetched from the backend
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useEffect with an empty dependency array [] runs once,
  // right after the component first renders — perfect for initial data fetching.
  useEffect(() => {
    const fetchFeaturedJobs = async () => {
      try {
        const response = await fetch(`${API_URL}/jobs`);
        const data = await response.json();

        if (response.ok) {
          // Only show the first 3 jobs as "featured" on the home page
          setFeaturedJobs(data.slice(0, 3));
        } else {
          setError("Could not load featured jobs.");
        }
      } catch (err) {
        setError("Server not reachable. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedJobs();
  }, []);

  return (
    <div>
      {/* ----- Hero Section ----- */}
      <section className="hero">
        <h1>Find Your Next Career Opportunity</h1>
        <p>
          Browse hundreds of job listings from top companies and apply in just
          a few clicks.
        </p>
        <Link to="/jobs" className="btn-hero">
          Browse All Jobs
        </Link>
      </section>

      {/* ----- Featured Jobs Section ----- */}
      <section className="featured-jobs">
        <h2>Featured Jobs</h2>

        {/* Conditional rendering based on loading/error/data state */}
        {loading && <p className="loading-text">Loading featured jobs...</p>}
        {error && <p className="error-text">{error}</p>}

        {!loading && !error && (
          <div className="job-grid">
            {featuredJobs.length > 0 ? (
              featuredJobs.map((job) => <JobCard key={job._id} job={job} />)
            ) : (
              <p>No jobs available right now.</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
