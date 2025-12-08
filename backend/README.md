# Backend API Documentation

## 1. Overview

The Backend is a robust REST API designed to serve high-volume sales data. It is built on **Node.js** and **Express**, utilizing **TypeScript** for reliability.

## 2. API Specification

### Base URL: \/api/sales\`n
### Endpoints

#### 1. Get Sales Records
**GET** \/\`n
Retrieves a paginated, filtered, and sorted list of sales records.

**Query Parameters:**
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| \page\ | Number | 1 | Current page number. |
| \pageSize\ | Number | 10 | Number of records per page. |
| \search\ | String | - | Multi-field text search. |
| \sortBy\ | String | - | Field to sort by (\date\, \quantity\, etc). |
| \order\ | String | \desc\ | Sort direction (\sc\ or \desc\). |
| \customerRegion\ | Array | - | Filter by region(s). |
| \minAge\ | Number | - | Minimum customer age. |

**Response Format:**
\\\json
{
  "data": [...],
  "pagination": {
    "totalItems": 1000000,
    "totalPages": 100000,
    "currentPage": 1
  }
}
\\\`n
#### 2. Get Statistics
**GET** \/statistics\`n
Returns aggregate metrics for the *currently filtered* dataset. This allows users to see "Total Revenue for North Region" dynamically.

**Response Format:**
\\\json
{
  "totalRevenue": 540000,
  "averageOrderValue": 120.50,
  "uniqueCustomers": 4500
}
\\\`n
## 3. Error Handling

The API uses a standardized error response format:
\\\json
{
  "status": "error",
  "message": "Invalid page number provided",
  "code": 400
}
\\\`n
## 4. Performance Optimizations

*   **Lean Queries**: All read operations use \.lean()\ to return Plain Old JavaScript Objects (POJOs), bypassing Mongoose's heavy document wrapping.
*   **Parallel Execution**: \Promise.all\ is used in \salesService\ to fetch Data and Count in parallel, reducing response time by ~40%.
