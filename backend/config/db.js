// config/db.js
// Handles the connection to our MongoDB database using Mongoose.
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // mongoose.connect() returns a promise, so we await it.
    // The connection string comes from our .env file (MONGO_URI).
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    // Stop the app if we can't connect to the database.
    process.exit(1);
  }
};

module.exports = connectDB;
