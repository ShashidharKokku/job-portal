// App.js
// The root component — sets up routing for the entire application.
// Demonstrates: React Router (Routes/Route), wrapping the app with Context Provider.
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import AppliedJobs from "./pages/AppliedJobs";

import "./App.css";

function App() {
  return (
    // AuthProvider wraps the whole app so every page/component can access
    // login state (user, token, login(), logout()) via useContext.
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:id" element={<JobDetails />} />

            {/* Protected route: only reachable when logged in */}
            <Route
              path="/applied-jobs"
              element={
                <ProtectedRoute>
                  <AppliedJobs />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
