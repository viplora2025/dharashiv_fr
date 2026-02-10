"use client";
import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Building,
  ListChecks,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Speaker,
  Megaphone,
  UserCog,
} from "lucide-react";
import { logout } from "@/utils/auth";

export default function ShivSenaSidebar({
  hidden = false,
  collapsed = false,
  onCollapseToggle,
}: any) {
  if (hidden) return null;

  const storedAdmin =
    typeof window !== "undefined" ? localStorage.getItem("admin") : null;
  const role = storedAdmin ? JSON.parse(storedAdmin).role : "staff";

  const menuItems = [
    // Staff Removed from these two
    {
      id: "dashboard",
      title: "Dashboard",
      url: "/dashboard",
      Icon: LayoutDashboard,
      roles: ["superadmin", "admin"],
    },
    {
      id: "complaints",
      title: "Complaints",
      url: "/dashboard/complaints",
      Icon: MessageCircle,
      roles: ["superadmin", "admin"],
    },
    {
      id: "announcements",
      title: "Announcements",
      url: "/dashboard/announcements",
      Icon: Megaphone,
      roles: ["superadmin", "admin", "staff"],
    },

    {
      id: "dailyVisit",
      title: "Daily Visitor",
      url: "/dashboard/dailyVisit",
      Icon: UserCog,
      roles: ["superadmin", "admin", "staff"],
    },

    // Staff can only see these
    {
      id: "visitor",
      title: "Event Visitor",
      url: "/dashboard/visitor",
      Icon: Users,
      roles: ["superadmin", "staff"],
    },
    {
      id: "events",
      title: "Events",
      url: "/dashboard/events",
      Icon: Calendar,
      roles: ["superadmin", "staff"],
    },

    // Restricted
    {
      id: "complainerlist",
      title: "Complainer List",
      url: "/dashboard/ComplaintList",
      Icon: ListChecks,
      roles: ["superadmin", "admin"],
    },
    {
      id: "taluka",
      title: "Taluka",
      url: "/dashboard/taluka",
      Icon: MapPin,
      roles: ["superadmin"],
    },
    {
      id: "department",
      title: "Department",
      url: "/dashboard/Department",
      Icon: Building,
      roles: ["superadmin"],
    },
    {
      id: "Adminlist",
      title: "Admin List",
      url: "/dashboard/Adminlist",
      Icon: Users,
      roles: ["superadmin"],
    },
  ];

  return (
    <aside
      className={`relative transition-all duration-300 bg-gradient-to-b from-orange-400 to-orange-500 dark:from-blue-950 dark:to-blue-950 text-white shadow-xl h-full rounded-[15px] flex flex-col ${collapsed ? "w-20" : "w-60"}`}
    >
      <div className="pt-10" />
      <nav className="flex-1 flex flex-col gap-1 pr-4">
        {menuItems.map((item) => {
          if (!item.roles.includes(role)) return null;
          return (
            <NavLink
              key={item.id}
              to={item.url}
              end={item.url === "/dashboard"}
              className={({ isActive }) =>
                `group relative flex items-center gap-4 py-3 px-6 transition-all ${isActive ? "bg-white text-orange-600 dark:bg-gray-700 dark:text-white rounded-r-full shadow-md translate-x-1" : "text-white/80 hover:bg-white/10 rounded-r-full"}`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 w-2 h-full bg-white" />
                  )}
                  <item.Icon className="w-5 h-5" />
                  {!collapsed && (
                    <span className="text-sm font-semibold whitespace-nowrap">
                      {item.title}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
      <div className="px-4 pb-4">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 py-3 px-4 bg-white/15 hover:bg-white/25 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="font-semibold text-sm">Logout</span>}
        </button>
      </div>

      {/* ===== COLLAPSE TOGGLE ===== */}
      <button
        onClick={() => onCollapseToggle?.(!collapsed)}
        className="absolute top-6 -right-3 p-1.5 rounded-full bg-white dark:bg-gray-700 shadow-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors z-10"
      >
        {collapsed ? (
          <ChevronRight
            size={16}
            className="text-gray-600 dark:text-gray-300"
          />
        ) : (
          <ChevronLeft size={16} className="text-gray-600 dark:text-gray-300" />
        )}
      </button>
    </aside>
  );
}
