// seed.js
// A helper script to fill the database with some sample job listings.
// Run it once with: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Job = require("./models/Job");

const sampleJobs = [
  {
    title: "Frontend Developer",
    company: "Bright Software Solutions",
    location: "Bengaluru",
    type: "Full-time",
    salary: "6-8 LPA",
    description:
      "We are looking for a Frontend Developer skilled in React.js to build responsive and user-friendly web applications. You will work closely with designers and backend developers to deliver high-quality features.",
    requirements: ["React.js", "JavaScript", "CSS3", "Git", "REST APIs"],
  },
  {
    title: "Backend Developer",
    company: "CloudNest Technologies",
    location: "Hyderabad",
    type: "Full-time",
    salary: "7-9 LPA",
    description:
      "Join our backend team to design and maintain REST APIs using Node.js and Express. Experience with MongoDB and authentication systems is a plus.",
    requirements: ["Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"],
  },
  {
    title: "Full Stack Developer Intern",
    company: "Pixel Forge Labs",
    location: "Remote",
    type: "Internship",
    salary: "15,000/month",
    description:
      "A great opportunity for freshers to gain hands-on experience with the MERN stack. You will assist in building and testing features across the frontend and backend.",
    requirements: ["React.js", "Node.js", "MongoDB", "Basic Git knowledge"],
  },
  {
    title: "UI/UX Designer",
    company: "Studio Nine Creatives",
    location: "Pune",
    type: "Part-time",
    salary: "20,000/month",
    description:
      "Design clean and intuitive interfaces for web and mobile applications. Collaborate with developers to ensure designs are implemented accurately.",
    requirements: ["Figma", "Adobe XD", "Wireframing", "User Research"],
  },
  {
    title: "React Native Developer",
    company: "Appify Innovations",
    location: "Remote",
    type: "Remote",
    salary: "8-10 LPA",
    description:
      "Build cross-platform mobile applications using React Native. You should be comfortable working with REST APIs and third-party libraries.",
    requirements: ["React Native", "JavaScript", "REST APIs", "Redux"],
  },
  {
    title: "Software Engineer",
    company: "Nimbus Data Systems",
    location: "Chennai",
    type: "Full-time",
    salary: "10-12 LPA",
    description:
      "We're hiring a Software Engineer to work on scalable backend services. Strong fundamentals in data structures and databases are required.",
    requirements: ["Node.js", "MongoDB", "Data Structures", "System Design basics"],
  },
  {
    title: "QA Engineer",
    company: "TrustLine Systems",
    location: "Mumbai",
    type: "Contract",
    salary: "5-7 LPA",
    description:
      "Test web applications manually and with basic automation scripts to ensure product quality before release.",
    requirements: ["Manual Testing", "Bug Tracking Tools", "Basic Selenium"],
  },
  {
    title: "MERN Stack Developer",
    company: "Vertex Digital",
    location: "Bengaluru",
    type: "Full-time",
    salary: "9-11 LPA",
    description:
      "Looking for a MERN stack developer to build and maintain full-stack web applications from scratch, including database design and API development.",
    requirements: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing jobs so we don't create duplicates each time we seed
    await Job.deleteMany({});
    console.log("Old job listings removed.");

    await Job.insertMany(sampleJobs);
    console.log(`${sampleJobs.length} sample jobs added successfully.`);

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDatabase();
