// // src/App.tsx
// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import { SidebarProvider } from "./components/ui/sidebar";
// import { ThemeProvider } from "./context/ThemeContext";

// import AppLayout from "./components/layout/AppLayout";
// import AdminDashboard from "./pages/AdminDashboard";
// import Login from "./pages/Login";
// import ComplaintForm from "./pages/ComplaintForm";
// import TalukaPage from "./pages/Taluka";
// import VillagePage from "./pages/village";


// export default function App() {
//   return (
//     <ThemeProvider>
//       <SidebarProvider>
//         <Routes>
//           {/* Public / auth */}
//           <Route path="/" element={<Login />} />

//           {/* Dashboard layout with nested routes */}
//           <Route path="/dashboard" element={<AppLayout />}>
//             <Route index element={<AdminDashboard />} />
//             <Route path="Complaints" element={<ComplaintForm />} />
//             <Route path="taluka" element={<TalukaPage />} />
//             {/* Add more child routes here if needed */}
//              <Route path="village" element={<VillagePage/>} />
//           </Route>
           
//           {/* Fallback route */}
//           <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//       </SidebarProvider>
//     </ThemeProvider>
//   );
// }


// src/App.tsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { SidebarProvider } from "./components/ui/sidebar";

import AppLayout from "./components/layout/AppLayout";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import ComplaintForm from "./pages/ComplaintForm";
import TalukaPage from "./pages/Taluka";
import VillagePage from "./pages/village";
import DepartmentPage from "./pages/Depatment";
import  ComplainerPage from "./pages/ComplaintsList";


export default function App() {
  return (
    <SidebarProvider>
      <Routes>
        {/* Public / auth */}
        <Route path="/" element={<Login />} />

        {/* Dashboard layout with nested routes */}
        <Route path="/dashboard" element={<AppLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="Complaints" element={<ComplaintForm />} />
          <Route path="taluka" element={<TalukaPage />} />
          <Route path="village" element={<VillagePage />} />
          <Route path="Department" element={<DepartmentPage />} />
                    <Route path="ComplaintList" element={< ComplainerPage />} />

        </Route>

        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SidebarProvider>
  );
}
