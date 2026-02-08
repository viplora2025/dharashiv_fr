



"use client";

import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import TopNavbar from "./TopNavbar";
import ShivSenaSidebar from "./shivsidebar";

export default function AppLayout() {
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  /* Theme handled by ThemeContext and globals */

  const toggleSidebarVisible = () => setSidebarHidden(prev => !prev);

  const toggleSidebarCollapsed = (next?: boolean) => {
    setSidebarCollapsed(typeof next === "boolean" ? next : !sidebarCollapsed);
  };

  return (
    <div
      className="
        h-screen w-screen overflow-hidden flex flex-col p-4 gap-4
        bg-slate-100
        dark:bg-gray-950
        transition-colors duration-300
      "
    >
      {/* Navbar toggle stays in navbar — no prop changes */}
      <TopNavbar
        sidebarHidden={sidebarHidden}
        onToggleSidebar={toggleSidebarCollapsed}
      />

      <div className="flex flex-1 gap-4 overflow-hidden">
        <ShivSenaSidebar
          hidden={sidebarHidden}
          collapsed={sidebarCollapsed}
          onCollapseToggle={toggleSidebarCollapsed}
        />

        <main
          className="
            flex-1 rounded-[20px]
            bg-slate-50 dark:bg-gray-900
            text-gray-900 dark:text-gray-100
            transition-colors duration-300
            overflow-y-auto overflow-x-hidden relative
            min-w-0
          "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
