// components/Navbar.js
// A reusable navigation bar shown on every page.
// Demonstrates: conditional rendering (based on login state) and React Router's Link/useNavigate.
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  // useContext lets us read the shared auth state set up in AuthContext.js
  const { user, isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // clears user/token from context + localStorage
    navigate("/login"); // redirect to login page after logging out
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Job<span>Portal</span>
      </Link>

      <div className="navbar-links">
        <Link to="/jobs">Jobs</Link>

        {/* Conditional rendering: show different links based on login state */}
        {isAuthenticated ? (
          <>
            <Link to="/applied-jobs">Applied Jobs</Link>
            <span className="navbar-username">Hi, {user?.name}</span>
            <button className="btn-link" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-nav-primary">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
