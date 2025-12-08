# Frontend Documentation

## 1. Overview

The Frontend is a high-performance Single Page Application (SPA) built with **React 18**, **TypeScript**, and **Vite**. It is designed to provide a desktop-class experience for data analysis.

## 2. Technical Stack

*   **Core**: React 18, TypeScript
*   **Build Tool**: Vite (for instant HMR and optimized production builds)
*   **Routing**: React Router v6 (utilizing Data Loaders)
*   **Styling**: Tailwind CSS (Utility-first, Dark Mode support)
*   **Icons**: Lucide React

## 3. Component Architecture

### Smart vs. Dumb Components
*   **Smart Components (Pages)**: \Dashboard.tsx\ handles layout and orchestrates data flow from the Router.
*   **Dumb Components (UI)**: \DataTable.tsx\, \StatsCard.tsx\ are purely presentational. They receive data via props and emit events via callbacks. This makes them reusable and easy to test.

### Key Components

#### \DataTable.tsx\`n*   **Responsibility**: Renders the sales grid.
*   **Features**: Handles empty states, loading skeletons, and responsive layouts.
*   **Optimization**: Uses \React.memo\ to prevent unnecessary re-renders when parent state changes.

#### \FilterBar.tsx\`n*   **Responsibility**: The control center for the dashboard.
*   **Logic**: It debounces text input to prevent API thrashing and serializes complex objects (arrays of regions) into URL search parameters.

## 4. State Management

We employ a **URL-First** strategy. The URL is the single source of truth.

**Flow:**
1.  User changes filter -> URL updates.
2.  React Router detects URL change -> Loader fires.
3.  Loader fetches new data -> Component re-renders.

**Advantages:**
*   **Deep Linking**: \/sales?region=North\ always loads the North region data.
*   **Browser Integration**: Native support for Back/Forward navigation.

## 5. Styling & Theming

*   **Dark Mode**: Implemented using Tailwind's \dark:\ modifier. The color palette is carefully chosen (Slate-900 for background, Indigo-500 for accents) to reduce eye strain during long analysis sessions.
*   **Responsiveness**: The layout adapts from a single-column view on mobile to a multi-column dashboard on desktop.
