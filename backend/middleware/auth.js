// middleware/auth.js
// This middleware protects routes that require a logged-in user.
// It checks for a valid JWT token in the request headers.
const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  // Expect the token in the "Authorization" header as: "Bearer <token>"
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided. Access denied." });
  }

  const token = authHeader.split(" ")[1]; // get the part after "Bearer "

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

module.exports = auth;
