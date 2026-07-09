// context/AuthContext.js
// We use React's Context API here so that login state (user + token)
// is available to every component in the app without "prop drilling"
// (i.e. passing props down through many layers of components).
import React, { createContext, useState, useEffect } from "react";

// 1. Create the context object
export const AuthContext = createContext();

// 2. Create a Provider component that will wrap our whole app
export const AuthProvider = ({ children }) => {
  // We keep the logged-in user's info and JWT token in state.
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // true while we check localStorage

  // On first load, check if the user was already logged in previously
  // (their token/user info is saved in localStorage from the last session).
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Called after a successful login/register API call
  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    // Persist to localStorage so the user stays logged in after refresh
    localStorage.setItem("token", jwtToken);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Called when the user clicks "Logout"
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  // Everything inside "value" is what components can access via useContext(AuthContext)
  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token, // true/false shortcut used for conditional rendering
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
