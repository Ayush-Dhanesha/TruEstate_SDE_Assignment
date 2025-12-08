# TruEstate SDE Assignment - Sales Management System

## 1. Assessment Overview

This project is a comprehensive solution to the TruEstate SDE Assignment, demonstrating a production-ready Full Stack application. It addresses the core challenge of **visualizing and managing large-scale datasets (1M+ records)** with a focus on performance, maintainability, and user experience.

**Key Deliverables Met:**
*   **Scalability**: Implemented server-side pagination and MongoDB indexing to handle 1,000,000+ records with sub-second query times.
*   **Data Integrity**: Strict TypeScript typing across Frontend and Backend ensures contract adherence and reduces runtime errors.
*   **UX Excellence**: A responsive, "Premium Dark Mode" interface with instant feedback loops and URL-persisted state for shareability.
*   **Code Quality**: Modular architecture with clear separation of concerns (Controller-Service-Model pattern).

---

## 2. Project Structure

The codebase follows a monorepo-style structure for clear separation of Frontend and Backend concerns.

\\\	ext
root/
+-- backend/                  # Node.js + TypeScript + Express API
¦   +-- src/
¦   ¦   +-- controllers/      # Request Handlers (Input parsing, Response formatting)
¦   ¦   +-- services/         # Business Logic (Complex filtering, Aggregation)
¦   ¦   +-- models/           # Mongoose Schemas & Types
¦   ¦   +-- routes/           # API Route Definitions
¦   ¦   +-- utils/            # Shared Utilities (Validation, Query Helpers)
¦   ¦   +-- index.ts          # Application Entry Point
¦   +-- package.json
¦   +-- README.md             # Detailed API Documentation
¦
+-- frontend/                 # React + TypeScript + Vite
¦   +-- src/
¦   ¦   +-- components/       # Reusable UI Components (Atomic Design)
¦   ¦   +-- pages/            # Route Views (Dashboard, Layouts)
¦   ¦   +-- loaders/          # Data Fetching (React Router v6)
¦   ¦   +-- hooks/            # Custom Hooks (useDebounce, etc.)
¦   ¦   +-- services/         # API Client Layer
¦   ¦   +-- styles/           # Tailwind & Global CSS
¦   +-- package.json
¦   +-- README.md             # Detailed UI Documentation
¦
+-- docs/
¦   +-- architecture.md       # In-depth System Design & Decision Log
+-- README.md                 # Project Root Documentation
\\\`n
---

## 3. Quick Start Guide

### Prerequisites
- **Node.js**: v16 or higher
- **MongoDB**: Local instance or Atlas Connection String

### Step 1: Backend Setup
\\\ash
cd backend
npm install
# The server will auto-seed 1M records if the database is empty
npm run dev
\\\`n*Server starts on port 3000*

### Step 2: Frontend Setup
\\\ash
cd frontend
npm install
npm run dev
\\\`n*Application opens at http://localhost:5173*

---

## 4. Key Technical Features

### Performance Optimization
-   **Server-Side Pagination**: Instead of sending 1MB+ of JSON, we send only requested chunks (e.g., 10 records), reducing network load.
-   **Compound Indexing**: MongoDB indexes on \[region, date]\ and \	ext\ indexes allow for O(log n) search complexity.

### Advanced Filtering
-   **Multi-Select**: Users can filter by multiple regions or categories simultaneously (e.g., "North" OR "South").
-   **Range Filtering**: Precise control over Age and Date ranges using \$gte\ and \$lte\ operators.

### Modern UI/UX
-   **URL Synchronization**: All filter states are stored in the URL. Refreshing the page restores the exact view.
-   **Debounced Search**: Prevents API flooding by waiting for user input to settle before querying.
-   **Skeleton Loading**: Provides visual continuity during data fetching.
