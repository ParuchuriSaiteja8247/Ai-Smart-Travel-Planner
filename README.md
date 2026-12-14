# 🌍 AI Smart Travel Planner — Complete System Manual & Code Walkthrough

> **Welcome!** If you are brand new to programming, web development, or software architecture, this document is written specifically for you. It explains what this project does, how all the moving parts fit together, and breaks down every single folder, file, and code concept in clear, simple terms.

---

## 📑 Table of Contents

1. [🌟 What is AI Smart Travel Planner?](#-what-is-ai-smart-travel-planner)
2. [🐣 Web Development 101: Absolute Beginner Concepts](#-web-development-101-absolute-beginner-concepts)
3. [🏛️ High-Level System Architecture](#️-high-level-system-architecture)
4. [🔄 Step-by-Step Core Workflows (How the System Operates)](#-step-by-step-core-workflows)
   - [Workflow 1: User Registration](#workflow-1-user-registration)
   - [Workflow 2: User Login & Session Persistence](#workflow-2-user-login--session-persistence)
   - [Workflow 3: Protected Route Access Guarding](#workflow-3-protected-route-access-guarding)
   - [Workflow 4: The "Budget Reality Check" Benchmark Engine](#workflow-4-the-budget-reality-check-benchmark-engine)
   - [Workflow 5: Sharing a Completed Trip Experience & Upvoting](#workflow-5-sharing-a-completed-trip-experience--upvoting)
5. [📂 Directory Tree at a Glance](#-directory-tree-at-a-glance)
6. [🔬 Deep Dive: Every Single Backend File Explained](#-deep-dive-every-single-backend-file-explained)
7. [💻 Deep Dive: Every Single Frontend File Explained](#-deep-dive-every-single-frontend-file-explained)
8. [🚀 How to Setup and Run the Project from Scratch](#-how-to-setup-and-run-the-project-from-scratch)
9. [🧪 Testing the APIs (Manual & Postman)](#-testing-the-apis)
10. [⚠️ Common Errors & Beginner Troubleshooting](#️-common-errors--beginner-troubleshooting)
11. [🔮 Complete Project Roadmap (Phases 1 through 9)](#-complete-project-roadmap)

---

## 🌟 What is AI Smart Travel Planner?

When people plan vacations, they usually face three massive headaches:
1. **Guesswork in budgeting:** You plan ₹20,000 for a 4-day Goa trip, but you have no idea if that covers decent hotels, local scooter rentals, or seafood shacks.
2. **Scattered information:** Flight details, hotel bookings, food spots, and hidden gems are spread across 10 different tabs and social media apps.
3. **Tourist traps:** Travelers overpay for taxis, book bad stays, or fall for tourist scams.

**The Solution:**
The **AI Smart Travel Planner** is an all-in-one web application built to eliminate this friction. In its current phase (Phase 2), it provides:
- **Rock-solid User Authentication:** Safe registration, login, profile management, and password security.
- **Budget Reality Check Engine:** You enter your destination (e.g. *Goa*), your trip duration (e.g. *4 days*), and your planned budget (e.g. *₹20,000*). The system analyzes real spending data submitted by verified travelers, calculates a **Feasibility Score**, shows category-by-category cost breakdowns (Stays, Food, Transport, Sightseeing), gives real warnings (e.g. *"Your hotel budget is ₹2,000 too low"*), and recommends tested hotels, restaurants, and local tips.
- **Community Traveler Feed:** A social knowledge base where travelers share completed trip itineraries, real costs, and upvote authentic advice.

---

## 🐣 Web Development 101: Absolute Beginner Concepts

If you have zero programming background, here is how modern web software works:

### 1. The Client (Frontend) vs. The Server (Backend)
- **Frontend (Client):** What the user sees on their screen (buttons, forms, colors, cards). It runs inside your web browser (Chrome, Edge, Safari). In this project, it is built with **React** and styled with **Tailwind CSS**.
- **Backend (Server):** The invisible brain running on a computer/server. It checks passwords, performs mathematical calculations, talks to the database, and enforces security. In this project, it is built with **Node.js** and **Express**.
- **Database (The Vault):** Where information is saved permanently. When you shut down your laptop, data in memory disappears, but data in the database remains forever. In this project, we use **MongoDB**.

```
[ Your Web Browser ]  <--- Internet (HTTP / JSON) --->  [ Node.js Server ]  <--->  [ MongoDB Database ]
    (Frontend)                                               (Backend)                   (Storage)
```

### 2. What is an API and JSON?
- **API (Application Programming Interface):** Think of an API like a waiter in a restaurant. You (the frontend) sit at a table looking at a menu. You tell the waiter what you want (`POST /api/auth/login`). The waiter takes your request to the kitchen (the backend server). The kitchen prepares your food, and the waiter brings it back to your table.
- **JSON (JavaScript Object Notation):** The text format that the frontend and backend use to communicate. It looks like key-value pairs:
  ```json
  {
    "name": "Jordan Rivera",
    "email": "jordan@example.com",
    "city": "Goa"
  }
  ```

### 3. What is JWT (JSON Web Token)?
When you log in to an amusement park, they give you a colored wristband. Whenever you line up for a roller coaster, the operator does not ask you for your passport and credit card again; they just glance at your wristband.
- In web development, that wristband is called a **JWT (JSON Web Token)**.
- When you log in with your email and password, the backend verifies you and gives you an encrypted text token.
- Every time your browser asks for your private dashboard, your browser automatically shows this token in the header (`Authorization: Bearer <token>`) or cookie. The server checks the signature and immediately knows who you are!

### 4. What is Password Hashing (Bcrypt)?
Never store passwords as plain text in a database! If a hacker ever breached the database, they would see everyone's password.
- Instead, this project uses **Bcrypt**.
- Bcrypt takes `"MySecretPassword123"` and transforms it through a one-way mathematical function into an irreversible string: `$2a$10$e8wF2oY9Q7k...`
- Even if someone steals the database, they cannot reverse that hash back into your password.

---

## 🏛️ High-Level System Architecture

This project is organized as a **Monorepo** (one git repository containing both the frontend and backend folders):

```
ai-smart-travel-planner phase 2/
├── backend/                  # Node.js + Express API server (Port 5000)
│   ├── src/
│   │   ├── config/           # Database & Environment settings
│   │   ├── controllers/      # Business logic (the actual decision makers)
│   │   ├── middleware/       # Guards, rate-limiters, error interceptors
│   │   ├── models/           # MongoDB blueprints (Schemas)
│   │   ├── routes/           # URL address routing
│   │   ├── sockets/          # Real-time WebSocket communication
│   │   ├── utils/            # Helper functions (JWT creator)
│   │   └── validators/       # Input validation rules
│   ├── package.json          # Backend libraries & dependencies
│   └── .env                  # Backend private secrets (DB password, JWT key)
│
├── frontend/                 # React + Vite Client app (Port 5173)
│   ├── src/
│   │   ├── components/       # Reusable UI pieces (Navbar, Cards, Modals)
│   │   ├── config/           # Axios HTTP client configuration
│   │   ├── context/          # Global application state (AuthContext)
│   │   ├── pages/            # Full screen views (Dashboard, Login, Feed)
│   │   └── services/         # API bridge functions
│   ├── package.json          # Frontend libraries & dependencies
│   └── .env                  # Frontend environment configuration
│
└── docs/                     # Postman test files and API documentation
```

### Technology Stack Summary

| Layer | Technology | Why We Use It |
| :--- | :--- | :--- |
| **Backend Runtime** | Node.js (v18+) | Fast, asynchronous JavaScript on the server. |
| **Backend Framework** | Express.js | Minimal, battle-tested web server framework for REST APIs. |
| **Database** | MongoDB + Mongoose | Flexible document database; Mongoose provides structured schemas. |
| **Authentication** | JWT + Bcrypt.js | Stateless tokens stored in localStorage and HTTP-only cookies. |
| **Security** | Helmet + Rate-Limiting + CORS | Prevents cross-site attacks, DDOS abuse, and brute-force guessing. |
| **Frontend Framework** | React 18 (Vite) | Lightning-fast reactive UI with component-driven architecture. |
| **Styling** | Tailwind CSS | Utility-first CSS for sleek, responsive modern UI styling. |
| **HTTP Client** | Axios | Simplifies sending network requests with built-in interceptors. |
| **Routing** | React Router DOM v6 | Seamless multi-page navigation without reloading the browser. |
| **Icons & Alerts** | Lucide React + React Hot Toast | Beautiful SVG iconography and toast notification popups. |

---

## 🔄 Step-by-Step Core Workflows

Here is the exact lifecycle of user actions from click to database.

---

### Workflow 1: User Registration

```
[User fills form: Name, Email, Phone, Password]
                       │
                       ▼
             [frontend/Register.jsx]
       Client-side validation (8+ chars, passwords match)
                       │
                       ▼  POST /api/auth/register
            [backend/app.js -> authRoutes.js]
                       │
                       ▼
            [middleware/authLimiter.js]
       Ensures IP hasn't exceeded 20 attempts
                       │
                       ▼
            [validators/authValidators.js]
       Validates email format, phone digits, password length
                       │
                       ▼
            [controllers/authController.js: registerUser]
       1. Queries User.findOne({ email }) to check duplicates
       2. Calls User.create(...)
              │
              ▼ [models/User.js pre('save') hook]
              Bcrypt generates salt (10 rounds) & hashes password
              │
       3. MongoDB writes new document to 'users' collection
       4. generateToken(user._id) creates signed JWT
       5. Sets HttpOnly cookie + sends JSON response
                       │
                       ▼
            [frontend/AuthContext.jsx]
       Stores token in localStorage, updates 'user' state
                       │
                       ▼
       React Router redirects to /dashboard with toast: "Account created!"
```

---

### Workflow 2: User Login & Session Persistence

1. **User enters Email & Password** on `Login.jsx`.
2. The request hits `POST /api/auth/login`.
3. `authController.loginUser` fetches the user by email with `select('+password')` (passwords are hidden by default for safety).
4. `user.comparePassword(candidatePassword)` runs `bcrypt.compare()`.
5. If matches: updates `lastLoginAt` and signs a new JWT token.
6. Frontend receives `{ success: true, token, user }`.
7. **Session Persistence:** When the user closes the tab or refreshes the page, `AuthContext.jsx` runs on startup (`useEffect`). It checks `localStorage.getItem('token')`. If present, it pings `GET /api/auth/profile`. The server verifies the token and immediately restores the user session without forcing them to log in again!

---

### Workflow 3: Protected Route Access Guarding

```
User types "http://localhost:5173/dashboard" in browser
                       │
                       ▼
             [frontend/App.jsx]
        Route wraps <Dashboard /> in <PrivateRoute />
                       │
                       ▼
        [components/PrivateRoute.jsx]
       Checks: Is loading? -> Show <Loader fullScreen />
       Checks: Is isAuthenticated?
             ├── NO  ──> Redirect to /login (saves intended destination in location.state)
             └── YES ──> Renders <Outlet /> (<Dashboard />)
```

If an existing session token expires while using the app:
1. Any Axios request receives a `401 Unauthorized` error.
2. The Axios response interceptor in `api.js` catches this and fires a global window event: `auth:unauthorized`.
3. `AuthContext.jsx` listens for this event, deletes the expired token from `localStorage`, and clears the user state.
4. `PrivateRoute.jsx` immediately redirects the user to `/login`.

---

### Workflow 4: The "Budget Reality Check" Benchmark Engine

This is one of the standout features of Phase 2!

```
[User enters: City: "Goa", Days: 4, Travel Style: "Mid-Range", Planned Budget: ₹20,000]
                               │
                               ▼
               [components/BenchmarkComparator.jsx]
                               │
                               ▼ POST /api/experiences/benchmark
            [controllers/experienceController.js: getBenchmark]
                               │
   ┌───────────────────────────┴───────────────────────────┐
   ▼                                                       ▼
Queries MongoDB for past logs                         If database is empty,
in that city (e.g. city: "Goa")                      auto-seeds curated travel logs
   │                                                       │
   └───────────────────────────┬───────────────────────────┘
                               │
                               ▼
         [Normalization & Mathematical Scaling Engine]
   For every matching trip log in the database:
   - Reads historical trip duration (e.g. 5 days, ₹25,000)
   - Calculates Ratio: (User Days / Historical Days) = 4 / 5 = 0.8
   - Scales total spend and category spends (Stay, Food, Cab, Sightseeing)
   - Averages all historical scaled values to determine true market cost
                               │
                               ▼
                    [Feasibility Scoring]
   Budget Ratio = User Planned Budget / Real Experienced Average Spend
   - If Ratio >= 1.25 -> "Comfortable / Premium Buffer" (Score: 100%)
   - If 0.88 - 1.24   -> "Realistic / Well-Balanced"
   - If 0.75 - 0.87   -> "Lean / Backpacker Tight"
   - If < 0.75        -> "Tight / High Risk" (Danger warning generated!)
                               │
                               ▼
                    [Insight Generator]
   Compares user's category allocation against real traveler spending:
   - e.g., If user allocated ₹4,000 for hotels but real average is ₹7,500:
     Generates Alert: "Your Hotel budget is ₹3,500 below historical average!"
                               │
                               ▼
      Returns Feasibility Score + Category Delta Bars +
      Tested Hotels + Tested Restaurants + On-Ground Tips!
```

---

### Workflow 5: Sharing a Completed Trip Experience & Upvoting

1. An authenticated traveler clicks **"Share Your Trip Budget"** on `/community`.
2. `ShareTripModal.jsx` opens an interactive form where the traveler enters:
   - Destination, duration, group size, total money spent.
   - Cost breakdown: Accommodation, Food, Transport, Activities, Shopping.
   - Real hotels stayed at (with cost per night, area, rating, review).
   - Real restaurants eaten at (with average cost per meal, recommended dish, vibe).
   - Places visited (entry fees, highlights, hours spent).
   - Pro tips and things to avoid (e.g. *"Rent scooters at the station for ₹350/day instead of ₹1200 cabs"*).
3. On submission, `POST /api/experiences` runs through `protect` middleware to record the author's user ID and saves the log to the database.
4. Other travelers can click the **Thumbs Up (Upvote)** button. `POST /api/experiences/:id/upvote` safely toggles upvotes and prevents the same user from upvoting more than once by tracking IDs in the `upvotedBy` array.

---

## 📂 Directory Tree at a Glance

```text
ai-smart-travel-planner phase 2/
├── README.md                          <-- You are here! Master project guide
│
├── backend/
│   ├── package.json                   <-- Backend scripts and npm package list
│   ├── .env                           <-- Local environment variables (PORT, MONGO_URI, JWT_SECRET)
│   ├── .env.example                   <-- Template environment variables
│   └── src/
│       ├── server.js                  <-- Boots DB, creates HTTP + Socket server, listens on port
│       ├── app.js                     <-- Express app configuration, security middlewares, route mounting
│       ├── config/
│       │   ├── env.js                 <-- Validates and exports environment variables safely
│       │   └── db.js                  <-- Mongoose database connection and disconnect logic
│       ├── models/
│       │   ├── User.js                <-- Schema for registered users (passwords, roles, locations)
│       │   └── TripExperience.js      <-- Schema for community trip logs, hotel/food reviews, breakdowns
│       ├── controllers/
│       │   ├── authController.js      <-- Register, Login, Logout, Get Profile, Update Profile logic
│       │   └── experienceController.js<-- Budget reality checks, experience search, upvoting, seeding
│       ├── routes/
│       │   ├── index.js               <-- Central hub mounting /auth, /experiences, and /health
│       │   ├── authRoutes.js          <-- Routes for /api/auth
│       │   ├── experienceRoutes.js    <-- Routes for /api/experiences
│       │   └── healthRoutes.js        <-- Routes for /api/health
│       ├── middleware/
│       │   ├── auth.js                <-- Protects routes via JWT verification; handles role permissions
│       │   ├── authLimiter.js         <-- Restricts brute force attempts to 20 tries per 15 mins
│       │   ├── rateLimiter.js         <-- Global rate limiter (200 requests per 15 mins)
│       │   ├── validate.js            <-- Gathers input validation errors and returns 400 responses
│       │   └── errorHandler.js        <-- Intercepts 404s and catches all runtime errors cleanly
│       ├── validators/
│       │   └── authValidators.js      <-- Input rules for registration, login, and profile updates
│       ├── utils/
│       │   └── token.js               <-- Generates and verifies signed JSON Web Tokens
│       └── sockets/
│           └── index.js               <-- Initializes WebSockets and user-specific notification rooms
│
├── frontend/
│   ├── index.html                     <-- HTML entry point for the browser
│   ├── vite.config.js                 <-- Vite build and development server configuration
│   ├── tailwind.config.js             <-- Tailwind CSS color palette, fonts, and theme customization
│   ├── postcss.config.js              <-- PostCSS pipeline for Tailwind processing
│   ├── package.json                   <-- Frontend dependencies (React, Lucide, Tailwind, Axios)
│   ├── .env                           <-- Frontend environment config (VITE_API_BASE_URL)
│   └── src/
│       ├── main.jsx                   <-- Boots React and mounts <App /> to DOM
│       ├── index.css                  <-- Global Tailwind styles and custom button/card utility classes
│       ├── App.jsx                    <-- Root router declaring public, protected, and fallback paths
│       ├── config/
│       │   └── api.js                 <-- Configured Axios instance with JWT interceptors
│       ├── context/
│       │   └── AuthContext.jsx        <-- Global React state managing user authentication status
│       ├── services/
│       │   └── experienceService.js   <-- Client helper calling backend experience and benchmark endpoints
│       ├── components/
│       │   ├── Navbar.jsx             <-- Top navigation bar with avatar, links, and logout button
│       │   ├── PrivateRoute.jsx       <-- Route guard ensuring only logged-in users enter private screens
│       │   ├── Loader.jsx             <-- Reusable loading spinner component
│       │   ├── BenchmarkComparator.jsx<-- Visual Budget Reality Check engine
│       │   └── ShareTripModal.jsx     <-- Multi-section modal for sharing completed trip budgets
│       └── pages/
│           ├── Dashboard.jsx          <-- Authenticated home dashboard displaying user status & spotlight
│           ├── Login.jsx              <-- User login form with client validation and error handling
│           ├── Register.jsx           <-- User registration form with instant feedback
│           ├── Profile.jsx            <-- User profile view with inline edit support
│           ├── CommunityExperiences.jsx<-- Hub for running Reality Checks and browsing the community feed
│           └── ScaffoldStatus.jsx     <-- Dev diagnostics page showing API health and phase roadmap
│
└── docs/
    ├── API_TESTING.md                 <-- Comprehensive guide with cURL commands for manual testing
    └── Postman_Collection.json       <-- Ready-to-import Postman collection of all API requests
```

---

## 🔬 Deep Dive: Every Single Backend File Explained

Let's inspect what every backend file actually does and why it was written.

### 1. `backend/src/server.js`
- **What is it?** The main starting point of the backend application.
- **What happens inside?**
  1. Calls `connectDB()` to make sure the database is alive before anything else happens.
  2. Wraps the Express `app` inside a standard Node.js `http.createServer(app)`.
  3. Attaches **Socket.IO** to allow real-time two-way communication between server and client.
  4. Starts listening for incoming connections on the configured port (default: `5000`).
  5. Sets up **Graceful Shutdown**: If you press `Ctrl+C` in your terminal (`SIGINT`), it cleanly closes the database connection and the web server before exiting, preventing corrupted data.

### 2. `backend/src/app.js`
- **What is it?** Configures the Express web server and sets up all standard security middleware.
- **Why is it separated from `server.js`?** This allows automated test runners (like Jest or Supertest) to test API endpoints without needing to bind to an actual network port.
- **Middlewares configured:**
  - `helmet()`: Automatically sets secure HTTP headers to prevent Cross-Site Scripting (XSS) and clickjacking.
  - `cors()`: Cross-Origin Resource Sharing. Allows your frontend (at `http://localhost:5173`) to talk to your backend (at `http://localhost:5000`) while blocking untrusted websites.
  - `compression()`: Compresses HTTP responses (gzip) to save bandwidth and speed up page load.
  - `express.json()` and `express.urlencoded()`: Converts incoming raw JSON request bodies into readable JavaScript objects (`req.body`).
  - `cookieParser()`: Reads cookies sent by the browser.
  - `morgan('dev')`: In development mode, logs every incoming request in the terminal with colored status codes.
  - `globalLimiter`: Applies rate-limiting to all `/api` routes.
  - `apiRouter`: Mounts all application routes under `/api`.
  - `notFound` and `errorHandler`: Catches any broken routes or thrown errors at the very end of the pipeline.

### 3. `backend/src/config/env.js`
- **What is it?** The single source of truth for all environment configuration.
- **Why it matters:** Instead of scattering `process.env.MY_SECRET` across 20 files, this file loads `.env` using `dotenv`, verifies that essential secrets (`MONGO_URI`, `JWT_SECRET`) exist, and exports a clean `env` object. If a critical variable is missing, it crashes immediately with a helpful error message instead of failing mysteriously later.

### 4. `backend/src/config/db.js`
- **What is it?** Connects the backend to the MongoDB database using the **Mongoose** library.
- **How it works:**
  - Calls `mongoose.connect(env.mongoUri)`.
  - Enables `strictQuery: true` to prevent unintended query injection.
  - Listens to connection lifecycle events (`connected`, `error`, `disconnected`) to give clear terminal logs.

### 5. `backend/src/models/User.js`
- **What is it?** The schema and blueprint for storing user accounts in MongoDB.
- **Key Fields:**
  - `name`: String, required, trimmed, max 80 characters.
  - `email`: String, required, unique, lowercase, validated with regex.
  - `password`: String, required, minimum 8 characters. Notice `{ select: false }`: by default, Mongoose will **never** return the password field in queries unless explicitly asked with `.select('+password')`.
  - `role`: Enum `['user', 'admin']` (defaults to `'user'`).
  - `homeLocation`: GeoJSON `Point` coordinates `[longitude, latitude]` for future location-based search in Phase 3.
  - `preferences`: Currency (default INR), language, and theme.
- **Special Functions:**
  - `userSchema.pre('save', ...)`: A pre-save lifecycle hook. Whenever a user is created or updates their password, it checks `this.isModified('password')`. If true, it automatically hashes the password using **Bcrypt** with salt rounds before saving to the database.
  - `comparePassword(candidate)`: Compares a user-typed password against the stored bcrypt hash.
  - `toSafeJSON()`: Helper method that strips out the password and internal `__v` version key before sending the user object to the client.

### 6. `backend/src/models/TripExperience.js`
- **What is it?** The database blueprint for storing real-world traveler itineraries, budgets, and reviews.
- **Key Schemas:**
  - `visitedPlaceSchema`: Name, category (fort, beach, cafe, etc.), entry cost, rating, highlight description, and hours spent.
  - `hotelReviewSchema`: Name, cost per night, rating, area, stay type (Hostel, Boutique Hotel, Resort, etc.), and review.
  - `restaurantReviewSchema`: Name, average cost per meal, rating, recommended dish, and vibe.
  - `tripExperienceSchema`: Contains author info, destination (city, state, country), travel style (budget, mid-range, luxury), duration in days, group size, total money spent, detailed category breakdown, arrays of reviewed hotels/food/places, pro tips, things to avoid, and upvotes count.
  - **Compound Indexes:** Indexes `destination.city` and `travelStyle` for lightning-fast search queries.

### 7. `backend/src/controllers/authController.js`
- **What is it?** Contains the business logic for all authentication operations.
- **Functions:**
  - `registerUser`: Validates duplicate email, creates the user, generates a JWT, sets an HttpOnly cookie, and returns safe user data with a `201 Created` status.
  - `loginUser`: Finds the user by email, checks password validity with `comparePassword`, verifies the account is active, updates `lastLoginAt`, and returns a JWT with a `200 OK` status.
  - `logoutUser`: Clears the HttpOnly authentication cookie.
  - `getProfile`: Returns the current user's profile information (guarded by auth middleware).
  - `updateProfile`: Allows users to safely update their `name`, `phone`, or `avatarUrl` without risk of overwriting sensitive fields like `role` or `password`.

### 8. `backend/src/controllers/experienceController.js`
- **What is it?** The engine powering the community trip logs and the **Budget Reality Check**.
- **Key Features:**
  - `INITIAL_CURATED_EXPERIENCES`: Seed data covering popular destinations like Goa, Jaipur, Manali, etc., with real hotels, restaurants, entry costs, and insider tips.
  - `ensureSeedData()`: Checks if the database is empty; if so, automatically inserts the curated seed trips so the app is immediately useful on first launch!
  - `getExperiences`: Fetches trips with filtering by city, travel style, duration range, full-text keyword search, and pagination.
  - `getBenchmark`: The core comparison engine. It takes the user's intended city, duration, travel style, and planned budget. It normalizes all historical trip data to match the user's number of days, calculates average category spends (stays, food, transport, activities), calculates a feasibility score (0–100%), generates personalized warnings/tips, and compiles deduplicated lists of tested hotels, restaurants, and places.
  - `createExperience`: Saves a new traveler trip log to the database.
  - `upvoteExperience`: Adds or removes an upvote from an experience, ensuring each user can only upvote once.

### 9. `backend/src/routes/` (`index.js`, `authRoutes.js`, `experienceRoutes.js`, `healthRoutes.js`)
- **What are they?** The address directory of your API.
  - `healthRoutes.js`: Defines `GET /api/health` to confirm the server is running and report database connection status.
  - `authRoutes.js`: Connects URLs like `/register`, `/login`, `/logout`, `/profile` to their respective controller functions and applies validation and rate-limiting middleware.
  - `experienceRoutes.js`: Connects URLs like `GET /`, `POST /benchmark`, `POST /`, `POST /:id/upvote`.
  - `index.js`: Combines all route modules into one master router mounted at `/api`.

### 10. `backend/src/middleware/`
- **What is middleware?** Code that runs *between* receiving an incoming request and executing the final controller.
  - `auth.js`: Contains `protect` (checks the JWT token from headers or cookies, verifies it, fetches the user, and attaches them to `req.user`) and `authorize` (verifies roles like `'admin'`).
  - `authLimiter.js`: Limits login/register attempts to 20 requests per 15 minutes per IP address to stop password brute-force bots.
  - `rateLimiter.js`: Limits global requests to 200 per 15 minutes to protect server resources.
  - `validate.js`: Checks the results of `express-validator`. If any inputs were invalid, it halts the request immediately and returns a formatted `400 Bad Request` with exact field error messages.
  - `errorHandler.js`: Intercepts unhandled errors. It automatically recognizes MongoDB errors like bad ID strings (`CastError`), schema validation failures (`ValidationError`), and duplicate email errors (`code: 11000`), turning them into friendly JSON responses instead of cryptic server crashes.

### 11. `backend/src/utils/token.js`
- **What is it?** Reusable JWT helpers.
  - `generateToken(userId)`: Uses `jwt.sign()` with `JWT_SECRET` and expiration time (e.g. 7 days).
  - `verifyToken(token)`: Verifies signature authenticity.
  - `getTokenCookieOptions()`: Sets secure cookie parameters (`httpOnly: true`, `secure` in production, `sameSite`).

### 12. `backend/src/sockets/index.js`
- **What is it?** Socket.IO real-time event configuration.
  - Sets up connection and disconnection events.
  - Allows clients to join individual rooms (e.g., `user:<userId>`) so future phases can push real-time flight/train delay alerts or price drop notifications directly to a specific user.

---

## 💻 Deep Dive: Every Single Frontend File Explained

Let's look at the client-side files built with React and Tailwind CSS.

### 1. `frontend/index.html` & `frontend/src/main.jsx`
- `index.html`: The single HTML webpage loaded by the browser. It includes the Google Fonts (Inter and Outfit) and defines `<div id="root"></div>`.
- `main.jsx`: The JavaScript entry point. It imports React, grabs the `#root` element, and mounts `<App />` using React 18's `createRoot`.

### 2. `frontend/src/App.jsx`
- **What is it?** The main traffic controller of the frontend.
- **How it works:**
  - Wraps the entire application inside `<AuthProvider>` (so all pages know if the user is logged in) and `<BrowserRouter>`.
  - Includes `<Toaster position="top-center" />` for displaying toast notifications.
  - Configures application routes:
    - `/login`: Public login page.
    - `/register`: Public registration page.
    - `/community` & `/benchmark`: Public Community Experiences and Budget Reality Check hub.
    - `/status`: Diagnostic page for checking Phase 1/2 status.
    - `/dashboard` & `/profile`: Protected behind `<PrivateRoute />`.
    - `*`: Any unknown URL automatically redirects to `/dashboard`.

### 3. `frontend/src/config/api.js`
- **What is it?** A customized **Axios** HTTP client used for all server requests.
- **Why not call `fetch()` directly?**
  - Sets `baseURL` automatically (reads `VITE_API_BASE_URL` or defaults to `/api`).
  - Enables `withCredentials: true` so auth cookies are transmitted.
  - **Request Interceptor:** Automatically reads `localStorage.getItem('token')` and attaches it to the `Authorization: Bearer <token>` header on every single outgoing request!
  - **Response Interceptor:** Watches for `401 Unauthorized` responses. If a session token expires, it dispatches an `auth:unauthorized` window event so the app can log the user out cleanly.

### 4. `frontend/src/context/AuthContext.jsx`
- **What is it?** The brain of frontend state management.
- **Why React Context?** Without Context, you would have to pass user details manually through dozens of component props ("prop drilling"). Context makes the user state globally accessible to any component with a single call: `const { user, login, logout } = useAuth()`.
- **Key Methods:**
  - `fetchProfile`: Calls `GET /api/auth/profile` to load user details.
  - `login(email, password)`: Sends credentials to the server, saves the token in `localStorage`, and updates `user`.
  - `register(...)`: Registers the account, saves the token, and updates `user`.
  - `logout()`: Informs the backend, wipes `localStorage`, and resets `user` to `null`.
  - `updateProfile(updates)`: Updates profile information and syncs state.

### 5. `frontend/src/services/experienceService.js`
- **What is it?** A clean service layer bridging the frontend UI with backend experience endpoints:
  - `getExperiences(params)`: Calls `GET /api/experiences`.
  - `getBenchmark(data)`: Calls `POST /api/experiences/benchmark`.
  - `getExperienceById(id)`: Calls `GET /api/experiences/:id`.
  - `createExperience(data)`: Calls `POST /api/experiences`.
  - `upvoteExperience(id)`: Calls `POST /api/experiences/:id/upvote`.

### 6. `frontend/src/components/PrivateRoute.jsx`
- **What is it?** A security wrapper for sensitive pages.
- **How it works:**
  - If `AuthContext` is still verifying the session on page load (`loading === true`), it renders `<Loader fullScreen />`.
  - If the user is logged in, it renders `<Outlet />` (the requested page).
  - If not logged in, it redirects to `/login` and remembers the page the user was trying to visit using `state={{ from: location }}`. Once the user logs in, they are immediately redirected back to their intended destination!

### 7. `frontend/src/components/Navbar.jsx`
- **What is it?** The navigation header visible at the top of authenticated pages.
- **Features:**
  - Displays the application logo with link to `/dashboard`.
  - Direct navigation button to **"Real Budgets & Stories"** (`/community`).
  - Displays the user's avatar image or fallback icon, along with their name linking to `/profile`.
  - Includes a one-click **Logout** button.

### 8. `frontend/src/components/Loader.jsx`
- **What is it?** A versatile animated SVG spinner with configurable sizes (`sm`, `md`, `lg`) and an optional text label. Supports full-screen centering for initial page boots.

### 9. `frontend/src/components/BenchmarkComparator.jsx`
- **What is it?** The interactive visual UI for the Budget Reality Check.
- **Features:**
  - Quick-select buttons for popular destinations (Goa, Manali, Jaipur, Udaipur, Kerala) or custom city input.
  - Controls for trip duration (days), travel style (budget, mid-range, luxury), and planned total budget.
  - Optional custom category budget sliders (Stays, Food, Transport, Sightseeing).
  - Visual status badge with color coding:
    - 🟢 Green: *Realistic / Well-Balanced*
    - 🟣 Indigo: *Comfortable / Premium Buffer*
    - 🟡 Amber: *Tight / High Risk*
  - Interactive comparison bars showing Planned vs. Experienced average spending for each category.
  - Real tested hotel and restaurant recommendation cards with average prices and reviews.

### 10. `frontend/src/components/ShareTripModal.jsx`
- **What is it?** A modal form enabling travelers to contribute real travel data.
- **Features:**
  - Multi-section inputs: Trip overview, exact spending breakdown.
  - Dynamic array builders: Add or remove multiple hotels, restaurants, visited spots, and tips with one click.
  - Instant form validation with loading states and error toast notifications.

### 11. `frontend/src/pages/`
- **`Login.jsx`:** Clean card interface with email and password inputs, a show/hide password toggle, a "Remember Me" checkbox, and a direct link to register.
- **`Register.jsx`:** Registration form validating full name, email, phone number, and password matching before submission.
- **`Dashboard.jsx`:** Authenticated homepage greeting the user by first name, showcasing a feature spotlight banner for the Budget Reality Check, and displaying empty states for upcoming trips, saved hotels, and routes.
- **`Profile.jsx`:** Displays user account details with an inline edit mode for name, phone, and avatar URL.
- **`CommunityExperiences.jsx`:** The community hub featuring dual tabs:
  - **Tab 1: Budget Reality Check:** Runs interactive comparisons using `BenchmarkComparator.jsx`.
  - **Tab 2: Real Traveler Feed:** Browse, search, filter, and upvote authentic community itineraries.
- **`ScaffoldStatus.jsx`:** Diagnostics screen that checks `/api/health` and displays the overall project roadmap status.

---

## 🚀 How to Setup and Run the Project from Scratch

Follow these instructions to get the entire project running on your local machine.

### Prerequisites
Make sure you have installed on your computer:
1. **Node.js** (version 18 or higher) — [Download here](https://nodejs.org/)
2. **Git** — [Download here](https://git-scm.com/)
3. **MongoDB:**
   - Either install [MongoDB Community Server](https://www.mongodb.com/try/download/community) locally.
   - OR create a free cloud database cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).

---

### Step 1: Configure the Backend

1. Open your terminal and navigate to the `backend` folder:
   ```bash
   cd "backend"
   ```

2. Check if a `.env` file exists. If not, copy `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Open `.env` and configure your settings:
   ```env
   NODE_ENV=development
   PORT=5000
   CLIENT_URL=http://localhost:5173

   # If using local MongoDB:
   MONGO_URI=mongodb://127.0.0.1:27017/ai-travel-planner

   # If using MongoDB Atlas Cloud, use your connection string:
   # MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/ai-travel-planner?retryWrites=true&w=majority

   JWT_SECRET=super_secret_jwt_key_make_this_long_and_random_12345
   JWT_EXPIRES_IN=7d
   JWT_COOKIE_EXPIRES_DAYS=7
   BCRYPT_SALT_ROUNDS=10
   ```

4. Install backend dependencies:
   ```bash
   npm install
   ```

5. Start the backend development server:
   ```bash
   npm run dev
   ```
   You should see:
   ```text
   ✅ MongoDB connected: 127.0.0.1/ai-travel-planner
   🚀 Server running in development mode on port 5000
      Health check: http://localhost:5000/api/health
   ```

---

### Step 2: Configure the Frontend

1. Open a **second terminal window** and navigate to the `frontend` folder:
   ```bash
   cd "frontend"
   ```

2. Verify or create the `.env` file:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

3. Install frontend dependencies:
   ```bash
   npm install
   ```

4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   You should see:
   ```text
   VITE v5.3.4  ready in 300 ms

   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

5. Open your browser and visit: **`http://localhost:5173`**!

---

## 🧪 Testing the APIs

You can test the backend without the frontend using **Postman** or **cURL**.

### 1. Check API Health
- **Endpoint:** `GET http://localhost:5000/api/health`
- **Response:**
  ```json
  {
    "success": true,
    "status": "ok",
    "timestamp": "2026-10-04T12:00:00.000Z",
    "database": "connected"
  }
  ```

### 2. Register a User
- **Endpoint:** `POST http://localhost:5000/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "name": "Alex Traveler",
    "email": "alex@example.com",
    "phone": "+91 9876543210",
    "password": "Password123"
  }
  ```

### 3. Log In
- **Endpoint:** `POST http://localhost:5000/api/auth/login`
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "email": "alex@example.com",
    "password": "Password123"
  }
  ```
- **Response:** Returns your signed JWT `token` and user object.

### 4. Run a Budget Reality Check
- **Endpoint:** `POST http://localhost:5000/api/experiences/benchmark`
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "city": "Goa",
    "durationDays": 4,
    "travelStyle": "mid-range",
    "plannedBudget": 20000
  }
  ```
- **Response:** Returns the `feasibilityScore`, category delta analysis, tested hotels, and tested restaurants.

*(For a full list of requests, refer to [`docs/API_TESTING.md`](docs/API_TESTING.md) or import [`docs/Postman_Collection.json`](docs/Postman_Collection.json) directly into Postman).*

---

## ⚠️ Common Errors & Beginner Troubleshooting

| Error | Why It Happens | How to Fix It |
| :--- | :--- | :--- |
| **`Failed to connect to MongoDB`** | The MongoDB database service is not running on your computer. | Start MongoDB locally (`net start MongoDB` on Windows, or `brew services start mongodb-community` on Mac), or check your Atlas connection string in `backend/.env`. |
| **`EADDRINUSE: address already in use :::5000`** | Another application or previous backend instance is already using port 5000. | Change `PORT=5001` in `backend/.env` (and update frontend `.env` to match), or terminate the process using port 5000. |
| **`CORS Error: No 'Access-Control-Allow-Origin' header`** | The frontend URL does not match `CLIENT_URL` in `backend/.env`. | Make sure `CLIENT_URL=http://localhost:5173` matches the exact URL of your Vite dev server. |
| **`Not authorized — no token provided` (401)** | You are trying to access a protected route without logging in first. | Log in via `/api/auth/login` and attach the returned token in the headers as: `Authorization: Bearer <your_token>`. |
| **`Validation failed: Email is required` (400)** | The request body is missing a required field or has improper formatting. | Ensure the request header `Content-Type: application/json` is set and all required fields are included. |

---

## 🔮 Complete Project Roadmap

Here is the master plan for all 9 phases of development:

- [x] **Phase 1: Project Foundation** — Monorepo setup, Express configuration, Mongoose database connection, environment variable auditing, security middleware, and Socket.IO initialization.
- [x] **Phase 2: Auth & Budget Reality Check** — User registration, login, JWT cookies, profile management, protected route guards, Community Experience sharing, and the mathematical Budget Reality Check engine.
- [ ] **Phase 3: Interactive Maps & Route Visualizer** — Google Maps API integration, GPS geolocation, place autocomplete search, and live route rendering.
- [ ] **Phase 4: Multi-Modal Travel Comparison Engine** — Comparing travel times and pricing across Trains (IRCTC mock), Buses (RedBus mock), Cabs (Uber/Ola mock), and Flights (Skyscanner/AviationStack).
- [ ] **Phase 5: Hotel & Stay Search** — Destination hotel search, interactive map markers, price filtering, and stay details.
- [ ] **Phase 6: Nearby Discovery & Hidden Gems** — Tourist attractions, restaurants, cafes, viewpoints, and local activities.
- [ ] **Phase 7: AI Travel Assistant** — Intelligent day-by-day itinerary generation tailored to the user's budget, style, and timeline.
- [ ] **Phase 8: Real-Time Trip Tools** — Live weather forecasts, interactive packing lists, expense tracking, and push notifications for delays.
- [ ] **Phase 9: Admin Dashboard & Analytics** — Platform usage metrics, user management, and verified community log moderation.

---

*Authored for the AI Smart Travel Planner project. For questions, bug reports, or feature contributions, consult the documentation in `/docs`.*
