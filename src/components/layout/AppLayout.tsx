



"use client";

import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import TopNavbar from "./TopNavbar";
import ShivSenaSidebar from "./shivsidebar";

export default function AppLayout() {
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Apply theme to <html>
  const applyTheme = (enabled: boolean) => {
    setDarkMode(enabled);
    document.documentElement.classList.toggle("dark", enabled);
  };

  // Load theme on mount (or system default)
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const enabled = saved === "dark" || (!saved && prefersDark);
    applyTheme(enabled);
  }, []);

  // 🔁 Listen for theme changes triggered from Navbar toggle
  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem("theme");
      applyTheme(saved === "dark");
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const toggleSidebarVisible = () => setSidebarHidden(prev => !prev);

  const toggleSidebarCollapsed = (next?: boolean) => {
    setSidebarCollapsed(typeof next === "boolean" ? next : !sidebarCollapsed);
  };

  return (
    <div
      className="
        h-screen w-screen overflow-hidden flex flex-col p-4 gap-4
        bg-[#DCDCDC]
        dark:bg-[#0f0f11]
        transition-colors duration-300
      "
    >
      {/* Navbar toggle stays in navbar — no prop changes */}
      <TopNavbar
        sidebarHidden={sidebarHidden}
        onToggleSidebar={toggleSidebarVisible}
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
            bg-[#DCDCDC] dark:bg-[#1b1b1f]
            text-black dark:text-white
            transition-colors duration-300
          "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
