import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import GenericPage from './pages/GenericPage';
import { dashboardLoader } from './loaders/dashboardLoader';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
    loader: dashboardLoader,
  },
  {
    path: "/nexus",
    element: <GenericPage title="Nexus" />,
    loader: dashboardLoader,
  },
  {
    path: "/intake",
    element: <GenericPage title="Intake" />,
    loader: dashboardLoader,
  },
  {
    path: "/services/pre-active",
    element: <GenericPage title="Services - Pre-active" />,
    loader: dashboardLoader,
  },
  {
    path: "/services/active",
    element: <GenericPage title="Services - Active" />,
    loader: dashboardLoader,
  },
  {
    path: "/services/blocked",
    element: <GenericPage title="Services - Blocked" />,
    loader: dashboardLoader,
  },
  {
    path: "/services/closed",
    element: <GenericPage title="Services - Closed" />,
    loader: dashboardLoader,
  },
  {
    path: "/invoices/proforma",
    element: <GenericPage title="Invoices - Proforma" />,
    loader: dashboardLoader,
  },
  {
    path: "/invoices/final",
    element: <GenericPage title="Invoices - Final" />,
    loader: dashboardLoader,
  },
]);

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;
