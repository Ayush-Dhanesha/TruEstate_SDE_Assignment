# Architecture & Design Documentation

## 1. System Overview

### 1.1 Design Philosophy
The **Sales Management System** was architected with three core principles:
1.  **Performance First**: Given the requirement of 1M+ records, all architectural decisions (pagination, indexing, lean queries) prioritize low latency.
2.  **Type Safety**: Strict TypeScript interfaces are shared conceptually between Frontend and Backend to prevent data contract violations.
3.  **Statelessness**: The backend is fully stateless, allowing for horizontal scaling. The frontend state is serialized into the URL, making the application shareable.

---

## 2. Backend Architecture

### 2.1 Layered Architecture Pattern
We utilize a **Controller-Service-Model (CSM)** pattern to ensure separation of concerns and testability.

#### **A. Controller Layer (\src/controllers\)**
*   **Role**: The entry point for HTTP requests. It handles input parsing, validation, and response formatting.
*   **Critical Decision**: Controllers contain *no business logic*. They strictly orchestrate data flow. This allows us to swap out the transport layer (e.g., from Express to Fastify) without rewriting business rules.

#### **B. Service Layer (\src/services\)**
*   **Role**: The heart of the application. It contains the business rules for filtering, sorting, and aggregation.
*   **Implementation**: The \SalesService\ class encapsulates complex MongoDB aggregation pipelines. It handles the logic for dynamic query construction (e.g., building \$or\ arrays for search).

#### **C. Data Access Layer (\src/models\)**
*   **Role**: Defines the data schema and interacts with the database.
*   **Tech Stack**: Mongoose is used for its robust schema validation. However, for read-heavy operations, we use \.lean()\ to bypass Mongoose document hydration, resulting in a **3-5x performance boost**.

### 2.2 Data Flow & Error Handling
1.  **Global Error Handler**: A centralized middleware captures all exceptions, differentiating between \Operational Errors\ (400 Bad Request) and \Programming Errors\ (500 Internal Server Error).
2.  **Validation**: Input validation occurs at the Controller level. Invalid query parameters result in immediate 400 responses, protecting the database from malformed queries.

---

## 3. Frontend Architecture

### 3.1 Component Composition
The UI is built using **Atomic Design** principles:
*   **Atoms**: Buttons, Inputs, Badges.
*   **Molecules**: \FilterBar\ (combines inputs), \StatsCard\ (combines text and icons).
*   **Organisms**: \DataTable\ (combines pagination, rows, headers).
*   **Templates**: \Dashboard\ (layout of organisms).

### 3.2 State Management Strategy
**Why URL-Based State?**
Traditional Redux/Context approaches trap state in memory. By lifting state to the URL (\?page=1&sort=date\):
1.  **Shareability**: Users can copy-paste links to specific data views.
2.  **Browser History**: The Back button works naturally.
3.  **Simplicity**: Removes the need for complex global state managers for this use case.

### 3.3 Data Fetching
We leverage **React Router v6 Loaders**:
*   **Parallelization**: Data fetching starts immediately when the route matches, not when the component mounts.
*   **UX**: Eliminates "layout shift" and waterfall requests.

---

## 4. Database Design & Optimization

### 4.1 Schema Design
The \SalesRecord\ schema is denormalized to optimize for read performance. Instead of joining \Customer\ and \Product\ tables, we store relevant data in a single document.

### 4.2 Indexing Strategy
To support the requirement of sub-second queries on 1M records, we implemented:

| Index Type | Fields | Purpose |
| :--- | :--- | :--- |
| **Text** | \customerName\, \productName\, \customerId\ | Enables high-performance full-text search without external engines like Elasticsearch. |
| **Compound** | \{ customerRegion: 1, date: -1 }\ | Optimizes the most common query pattern: Filtering by Region and Sorting by Date. |
| **Single** | \date\ | Optimizes range queries and time-series analysis. |

### 4.3 Aggregation Pipelines
For the \Statistics\ endpoint, we use MongoDB Aggregation Framework (\$facet\) to calculate Totals, Averages, and Unique Counts in a **single database round-trip**, rather than multiple queries.
