# TruEstate SDE Assignment - Sales Management System

## 1. Overview
This project is a full-stack MERN application designed to manage and visualize large-scale sales datasets. It features a robust backend capable of handling over 1 million records with efficient querying strategies and a responsive, modern frontend dashboard. The system emphasizes performance through server-side operations and provides a seamless user experience with URL-persisted state management.

## 2. Tech Stack
*   **Frontend**: React, TypeScript, Vite, Tailwind CSS, Recharts, React Router DOM.
*   **Backend**: Node.js, Express, TypeScript, Mongoose.
*   **Database**: MongoDB (Atlas) with compound and text indexing.
*   **Deployment**: Vercel (Serverless Functions).

## 3. Search Implementation Summary
Search is implemented using MongoDB's full-text search capabilities. A text index is created on `customerName`, `productName`, `employeeName`, `customerId`, and `phoneNumber`. On the frontend, user input is debounced (500ms) to prevent API flooding, ensuring efficient and relevant result retrieval without overloading the server.

## 4. Filter Implementation Summary
The application supports complex, multi-criteria filtering. Users can filter by categorical data (Region, Gender, Payment Method) using multi-select checkboxes and numerical/date data (Age, Date Range) using range selectors. These filters are applied on the backend using Mongoose aggregation pipelines to ensure speed and accuracy, even with large datasets.

## 5. Sorting Implementation Summary
Sorting is handled server-side to ensure correctness across the entire dataset, not just the current page. Users can sort by any column (e.g., Date, Total Amount, Rating) in ascending or descending order. The backend dynamically constructs the sort object based on the request parameters, leveraging database indexes for optimal performance.

## 6. Pagination Implementation Summary
To handle large datasets efficiently, server-side pagination is implemented. The API accepts `page` and `pageSize` parameters, using MongoDB's `skip()` and `limit()` methods to return only the necessary data chunks. The frontend displays a pagination control that updates the URL, allowing users to navigate through millions of records seamlessly.

## 7. Project Structure
The codebase follows a monorepo-style structure for clear separation of Frontend and Backend concerns.

```text
root/
├── backend/                  # Node.js + TypeScript + Express API
│   ├── src/
│   │   ├── controllers/      # Request Handlers (Input parsing, Response formatting)
│   │   ├── services/         # Business Logic (Complex filtering, Aggregation)
│   │   ├── models/           # Mongoose Schemas & Types
│   │   ├── routes/           # API Route Definitions
│   │   ├── utils/            # Shared Utilities (Validation, Query Helpers)
│   │   └── index.ts          # Application Entry Point
│   ├── package.json
│   └── README.md             # Detailed API Documentation
│
├── frontend/                 # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/       # Reusable UI Components (Atomic Design)
│   │   ├── pages/            # Route Views (Dashboard, Layouts)
│   │   ├── loaders/          # Data Fetching (React Router v6)
│   │   ├── hooks/            # Custom Hooks (useDebounce, etc.)
│   │   ├── services/         # API Client Layer
│   │   └── styles/           # Tailwind & Global CSS
│   ├── package.json
│   └── README.md             # Detailed UI Documentation
│
├── docs/
│   └── architecture.md       # In-depth System Design & Decision Log
└── README.md                 # Project Root Documentation
```

## 8. Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas Connection String

### Backend Setup
1.  Navigate to `backend/`: `cd backend`
2.  Install dependencies: `npm install`
3.  Create `.env` file with `MONGODB_URI`.
4.  Seed data (optional): `npm run seed`
5.  Start server: `npm run dev`

### Frontend Setup
1.  Navigate to `frontend/`: `cd frontend`
2.  Install dependencies: `npm install`
3.  Start application: `npm run dev`
