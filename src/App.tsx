

import { Routes, Route, Navigate } from "react-router-dom";

import { SidebarProvider } from "./components/ui/sidebar";
import { ThemeProvider } from "./context/ThemeContext";
// in app/layout.tsx or _app.tsx
import 'leaflet/dist/leaflet.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import AppLayout from "./components/layout/AppLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/Login";
import ComplaintForm from "./pages/ComplaintForm";
import TalukaPage from "./pages/Taluka";
import DepartmentPage from "./pages/Department";
import ComplainerPage from "./pages/ComplaintsList";
import AdminCRUD from "./pages/AdminList";
import VisitorPage from "./pages/visitor";
import EventPage from "./pages/events";
import ProtectedRoute from "@/components/ProtectedRoute";
import { AuthProvider } from "@/context/AuthContext";
import Anouncements from "./pages/Anouncements";
import DailyVisit from "./pages/DailyVisit";

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SidebarProvider>
          <Routes>
            {/* Public Login Route */}
            <Route path="/" element={<AdminLogin />} />

            {/* Protected Dashboard */}
            <Route
              path="/dashboard/*"
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="Complaints" element={<ComplaintForm />} />
              <Route path="announcements" element={<Anouncements />} />
              <Route path="dailyVisit" element={<DailyVisit />} />
              <Route path="taluka" element={<TalukaPage />} />
              <Route path="Department" element={<DepartmentPage />} />
              <Route path="ComplaintList" element={<ComplainerPage />} />
              <Route path="AdminList" element={<AdminCRUD />} />
              <Route path="visitor" element={<VisitorPage />} />
              <Route path="events" element={<EventPage />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {/* Toast Notifications */}
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </SidebarProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
