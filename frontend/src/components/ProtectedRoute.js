// components/ProtectedRoute.js
// A wrapper component that only renders its children if the user is logged in.
// Otherwise it redirects them to the Login page.
// This demonstrates the "protected routes" requirement using React Router.
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);

  // While we're still checking localStorage for an existing session,
  // avoid flashing a redirect — just show a simple loading message.
  if (loading) {
    return <p className="loading-text">Loading...</p>;
  }

  if (!isAuthenticated) {
    // "replace" avoids adding the protected page to browser history
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
