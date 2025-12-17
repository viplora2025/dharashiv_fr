import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AppUsers from "../pages/AppUser";
import Auth from "../pages/Auth";
import Taluka from "../pages/Taluka";
import Village from "../pages/Village";

import Navbar from "../components/Navbar";
// Make sure the file name is capitalized and the default export matches:
// e.g. src/components/layout/ShivSidebar.tsx exporting `export default function ShivSidebar() { ... }`
import ShivSidebar from "../components/layout/shivsidebar";

const AppRoutes = () => (
  <Router>
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <ShivSidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-4">
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/appusers" element={<AppUsers />} />
            <Route path="/taluka" element={<Taluka />} />
            <Route path="/village" element={<Village />} />
            {/* optional: add a default route */}
            <Route path="*" element={<AppUsers />} />
          </Routes>
        </main>
      </div>
    </div>
  </Router>
);

export default AppRoutes;
