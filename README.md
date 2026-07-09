# Job Portal — MERN Stack (Mini LinkedIn Jobs Clone)

A simple full-stack Job Portal built with **MongoDB, Express.js, React.js, and Node.js**
(the MERN stack) plus plain CSS3 — no UI libraries, no TypeScript, no Redux.
It's designed as a **fresher/portfolio project**: clean, readable, and easy to explain
in an interview.

---

## Table of Contents
1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Folder Structure](#folder-structure)
4. [How It Works (Architecture)](#how-it-works-architecture)
5. [Setup & Installation](#setup--installation)
6. [API Endpoints](#api-endpoints)
7. [Database Schema](#database-schema)
8. [React Concepts Demonstrated](#react-concepts-demonstrated)
9. [Possible Interview Questions & Answers](#possible-interview-questions--answers)

---

## Features

- User registration & login with hashed passwords (bcrypt) and JWT-based authentication
- Protected frontend routes (e.g. "Applied Jobs" is only visible when logged in)
- Browse jobs, search by title, filter by location and job type
- View full job details
- Apply to a job (duplicate applications are blocked)
- View a personal list of applied jobs with status
- Fully responsive UI built with plain CSS3

---

## Tech Stack

| Layer      | Technology                          |
|------------|--------------------------------------|
| Frontend   | React.js (functional components + hooks), React Router, plain CSS3 |
| Backend    | Node.js, Express.js                  |
| Database   | MongoDB with Mongoose ODM            |
| Auth       | JWT (jsonwebtoken) + bcryptjs for password hashing |

---

## Folder Structure

```
job-portal/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection logic
│   ├── middleware/
│   │   └── auth.js             # JWT verification middleware (protects routes)
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Job.js              # Job schema
│   │   └── Application.js      # Application schema (links User <-> Job)
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth/*
│   │   ├── jobRoutes.js        # /api/jobs/*
│   │   └── applicationRoutes.js# /api/applications/*
│   ├── seed.js                 # Script to insert sample jobs into MongoDB
│   ├── server.js               # Express app entry point
│   ├── .env.example            # Environment variable template
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js       # Top navigation bar
│   │   │   ├── JobCard.js      # Reusable job summary card
│   │   │   └── ProtectedRoute.js # Wrapper that blocks unauthenticated access
│   │   ├── context/
│   │   │   └── AuthContext.js  # Global auth state via Context API
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Jobs.js
│   │   │   ├── JobDetails.js
│   │   │   └── AppliedJobs.js
│   │   ├── App.js              # Route definitions
│   │   ├── App.css             # All component styling (plain CSS3)
│   │   ├── index.js            # React DOM render entry point
│   │   └── index.css           # Global resets
│   ├── .env.example
│   └── package.json
│
└── README.md
```

This structure is intentionally simple — each folder has **one clear job**
(models = data shape, routes = API endpoints, middleware = request
gatekeeping, pages = full screens, components = reusable pieces).

---

## How It Works (Architecture)

```
 React (frontend, port 3000)
        |
        |  fetch() calls with JSON  +  JWT in Authorization header
        v
 Express REST API (backend, port 5001)
        |
        |  Mongoose queries
        v
 MongoDB (users, jobs, applications collections)
```

1. **Frontend and backend are two completely separate apps** that talk to each
   other over HTTP using `fetch()`. This is a common pattern in real-world
   MERN apps and keeps concerns separated.
2. **Authentication is stateless (JWT-based).** When a user logs in, the
   backend signs a token containing their user ID. The frontend stores this
   token in `localStorage` and sends it in the `Authorization` header on every
   request that needs to know "who is logged in" (e.g. applying for a job).
3. **React Context API** (`AuthContext.js`) holds the logged-in user's info
   and token in memory so any component can access it with `useContext`,
   without passing props down manually through every layer.
4. **Protected routes** on the frontend (`ProtectedRoute.js`) check
   `isAuthenticated` from context and redirect to `/login` if the user isn't
   logged in. On the backend, the `auth.js` middleware does the equivalent
   job by verifying the JWT before allowing access to protected endpoints.

---

## Setup & Installation

### Prerequisites
- Node.js (v16+) installed
- MongoDB running locally, or a free MongoDB Atlas cluster

### 1. Backend Setup

```bash
cd backend
npm install

# Create your .env file from the example and fill in your values
cp .env.example .env
```

Edit `.env`:
```
MONGO_URI=mongodb://127.0.0.1:27017/job-portal
JWT_SECRET=any_long_random_string
PORT=5000
```

Seed the database with sample jobs (run once):
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
# Server running on http://localhost:5000
```

### 2. Frontend Setup

Open a **new terminal window**:

```bash
cd frontend
npm install

cp .env.example .env
```

Edit `.env` if your backend runs on a different port:
```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
# Opens http://localhost:3000
```

### 3. Try it out
1. Go to `http://localhost:3000`
2. Click **Register** and create an account
3. **Login** with those credentials
4. Browse **Jobs**, use search/filters, open a job, and click **Apply Now**
5. Check **Applied Jobs** to see your application

---

## API Endpoints

Base URL: `http://localhost:5001/api`

### Auth Routes (`/api/auth`)

| Method | Endpoint         | Description                  | Protected? |
|--------|------------------|-------------------------------|------------|
| POST   | `/auth/register` | Register a new user           | No |
| POST   | `/auth/login`    | Log in and receive a JWT token| No |
| POST   | `/auth/logout`   | Logout (frontend clears token)| No |

**Register request body:**
```json
{ "name": "John Doe", "email": "john@example.com", "password": "secret123" }
```

**Login request body:**
```json
{ "email": "john@example.com", "password": "secret123" }
```

**Login response:**
```json
{
  "message": "Login successful.",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

### Job Routes (`/api/jobs`)

| Method | Endpoint                                | Description                      | Protected? |
|--------|------------------------------------------|-----------------------------------|------------|
| GET    | `/jobs`                                  | Get all jobs                      | No |
| GET    | `/jobs?search=react&location=pune&type=Remote` | Get jobs filtered by title/location/type | No |
| GET    | `/jobs/:id`                              | Get a single job's full details   | No |

### Application Routes (`/api/applications`)

| Method | Endpoint                | Description                                 | Protected? |
|--------|--------------------------|-----------------------------------------------|------------|
| POST   | `/applications/:jobId`  | Apply for a job (blocks duplicate applications)| **Yes** |
| GET    | `/applications/my`      | Get all jobs the logged-in user applied to    | **Yes** |

Protected routes require this header:
```
Authorization: Bearer <jwt_token>
```

---

## Database Schema

**User**
```js
{ name: String, email: String (unique), password: String (hashed), timestamps }
```

**Job**
```js
{
  title: String, company: String, location: String,
  type: String (enum: Full-time/Part-time/Internship/Remote/Contract),
  salary: String, description: String, requirements: [String],
  postedDate: Date, timestamps
}
```

**Application**
```js
{
  user: ObjectId (ref: User),
  job: ObjectId (ref: Job),
  status: String (enum: Applied/Under Review/Rejected/Selected),
  appliedDate: Date, timestamps
}
// unique compound index on (user, job) prevents duplicate applications
```

---

## React Concepts Demonstrated

| Concept | Where |
|---|---|
| **Functional components** | Every component in `components/` and `pages/` |
| **Props** | `JobCard.js` receives `job` as a prop from `Home.js`, `Jobs.js` |
| **useState** | Form fields (`Login.js`, `Register.js`), fetched data & loading/error states everywhere |
| **useEffect** | Fetching jobs on page load (`Home.js`, `Jobs.js`), fetching job details on route change (`JobDetails.js`) |
| **useContext** | `AuthContext.js` shared across `Navbar.js`, `Login.js`, `ProtectedRoute.js`, etc. |
| **Context API** | Global authentication state without prop-drilling |
| **React Router** | `BrowserRouter`, `Routes`, `Route`, `Link`, `useNavigate`, `useParams` in `App.js` and pages |
| **Form handling** | Controlled inputs with `value` + `onChange` in `Login.js` / `Register.js` |
| **Conditional rendering** | Logged-in vs logged-out navbar, loading/error/empty states across pages |
| **API calls with fetch** | Every page that talks to the backend uses the native `fetch()` API |
| **Component composition** | `Navbar` + `main` rendered around all `Routes` in `App.js` |
| **Controlled dynamic routing** | `/jobs/:id` read via `useParams()` in `JobDetails.js` |

---

## Possible Interview Questions & Answers

**Q: Why did you use the Context API instead of Redux?**
A: The app only needs to share one piece of global state — the logged-in
user and their token. Context API is built into React and is simpler to
set up and explain than adding an external state management library for
a project this size.

**Q: How does your app know a user is logged in after a page refresh?**
A: The JWT token and user info are saved to `localStorage` on login. When
the app first loads, `AuthContext.js` checks `localStorage` inside a
`useEffect` and restores the session if a token is found.

**Q: How do you prevent a user from applying to the same job twice?**
A: Two layers of protection: (1) the backend checks if an `Application`
document already exists for that `user` + `job` pair before creating a new
one, and (2) a unique compound index on `(user, job)` in MongoDB guarantees
it at the database level even under race conditions.

**Q: How are protected routes implemented?**
A: On the frontend, `ProtectedRoute.js` checks `isAuthenticated` from
`AuthContext` and redirects to `/login` if false. On the backend, the
`auth.js` middleware verifies the JWT sent in the `Authorization` header
before allowing the request to reach the route handler.

**Q: Why store the JWT in localStorage instead of cookies?**
A: For a simple project it's easier to manage manually with `fetch` and
avoids CORS/cookie complexity. In a production app, an httpOnly cookie
would be more secure against XSS — this is a good tradeoff to mention if asked.

---

## Notes

- This project intentionally avoids advanced patterns (no Redux, no
  TypeScript, no server-side rendering) so it stays approachable for a
  fresher and easy to explain end-to-end in an interview.
- Passwords are hashed with `bcryptjs` before being stored — plain text
  passwords are never saved to the database.
