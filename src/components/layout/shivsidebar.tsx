
// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { LayoutDashboard, Users, MapPin, MessageCircle, CalendarDays, Bell, Settings, Menu, ChevronLeft, ChevronRight } from "lucide-react";
// import { useTheme } from "@/context/ThemeContext";

// type Props = {
//   hidden?: boolean;
//   collapsed?: boolean;
//   onCollapseToggle?: (next: boolean) => void;
// };

// export default function ShivSenaSidebar({ hidden = false, collapsed: collapsedProp, onCollapseToggle }: Props) {
//   const [localCollapsed, setLocalCollapsed] = useState(false);
//   const collapsed = typeof collapsedProp === "boolean" ? collapsedProp : localCollapsed;
//   const { theme } = useTheme();

//   if (hidden) return null;

//   const toggleCollapsed = () => {
//     const next = !collapsed;
//     onCollapseToggle?.(next);
//     if (typeof collapsedProp !== "boolean") setLocalCollapsed(next);
//   };

//   const menuItems = [
//     { id: "dashboard", title: "Dashboard", url: "/dashboard", Icon: LayoutDashboard },
//     { id: "taluka", title: "Taluka", url: "/taluka", Icon: MapPin },
//     { id: "villages", title: "Villages", url: "/villages", Icon: Users },
//     { id: "complaints", title: "Complaints", url: "/ComplaintForm", Icon: MessageCircle },
//     { id: "events", title: "Events", url: "/events", Icon: CalendarDays },
//     { id: "notifications", title: "Notifications", url: "/notifications", Icon: Bell },
//     { id: "settings", title: "Settings", url: "/settings", Icon: Settings },
//   ];

//   return (
//     <aside
//       className={`flex flex-col h-screen transition-all duration-300 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 border-r border-gray-200 dark:border-gray-700 shadow-lg ${collapsed ? "w-16" : "w-64"}`}
//     >
//       {/* Header */}
//       <div className="flex items-center justify-between h-16 border-b border-gray-200 dark:border-gray-700 px-2">
//         {!collapsed && <span className="text-xs font-semibold">ShivSena Menu</span>}
//         <button
//           onClick={toggleCollapsed}
//           className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition hidden md:inline-flex"
//         >
//           {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
//         </button>
//       </div>

//       {/* Menu */}
//       <nav className="flex-1 overflow-y-auto p-2">
//         {menuItems.map((item) => (
//           <NavLink
//             key={item.id}
//             to={item.url}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-3 py-2 rounded-md transition-colors duration-200 mb-1 ${isActive ? "bg-orange-100 text-orange-700 dark:bg-orange-700 dark:text-white font-semibold" : "hover:bg-gray-100 dark:hover:bg-gray-800"}`
//             }
//             title={collapsed ? item.title : undefined}
//           >
//             <item.Icon className="w-4 h-4 flex-none" />
//             {!collapsed && <span>{item.title}</span>}
//           </NavLink>
//         ))}
//       </nav>

//       {/* Footer */}
//       <div className="border-t border-gray-200 dark:border-gray-700 p-2">
//         <button className="w-full flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">
//           <Menu className="w-4 h-4" />
//           {!collapsed && <span>More</span>}
//         </button>
//       </div>
//     </aside>
//   );
// }

// // src/components/layout/shivsidebar.tsx
// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Users,
//   MapPin,
//   MessageCircle,
//   CalendarDays,
//   Bell,
//   Settings,
//   Menu,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import { useTheme } from "@/context/ThemeContext";

// type Props = {
//   hidden?: boolean;
//   collapsed?: boolean;
//   onCollapseToggle?: (next: boolean) => void;
// };

// export default function ShivSenaSidebar({ hidden = false, collapsed: collapsedProp, onCollapseToggle }: Props) {
//   const [localCollapsed, setLocalCollapsed] = useState(false);
//   const collapsed = typeof collapsedProp === "boolean" ? collapsedProp : localCollapsed;
//   const { theme } = useTheme();

//   if (hidden) return null;

//   const toggleCollapsed = () => {
//     const next = !collapsed;
//     onCollapseToggle?.(next);
//     if (typeof collapsedProp !== "boolean") setLocalCollapsed(next);
//   };

//   const menuItems = [
//     { id: "dashboard", title: "Dashboard", url: "/dashboard", Icon: LayoutDashboard },
//     { id: "taluka", title: "Taluka", url: "/dashboard/taluka", Icon: MapPin },
//     { id: "villages", title: "Villages", url: "/dashboard/villages", Icon: Users },
//     { id: "complaints", title: "Complaints", url: "/dashboard/complaints", Icon: MessageCircle },
//     { id: "events", title: "Events", url: "/dashboard/events", Icon: CalendarDays },
//     { id: "notifications", title: "Notifications", url: "/dashboard/notifications", Icon: Bell },
//     { id: "settings", title: "Settings", url: "/dashboard/settings", Icon: Settings },
//   ];

//   return (
//     <aside
//       className={`flex flex-col h-screen transition-all duration-300 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 border-r border-gray-200 dark:border-gray-700 shadow-lg ${collapsed ? "w-16" : "w-64"}`}
//     >
//       <div className="flex items-center justify-between h-16 border-b border-gray-200 dark:border-gray-700 px-2">
//         {!collapsed && <span className="text-xs font-semibold">ShivSena Menu</span>}
//         <button
//           onClick={toggleCollapsed}
//           className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition hidden md:inline-flex"
//           aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
//         >
//           {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
//         </button>
//       </div>

//       <nav className="flex-1 overflow-y-auto p-2">
//         {menuItems.map((item) => (
//           <NavLink
//             key={item.id}
//             to={item.url}
//             end={item.url === "/dashboard"}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-3 py-2 rounded-md transition-colors duration-200 mb-1 ${
//                 isActive
//                   ? "bg-orange-100 text-orange-700 dark:bg-orange-700 dark:text-white font-semibold"
//                   : "hover:bg-gray-100 dark:hover:bg-gray-800"
//               }`
//             }
//             title={collapsed ? item.title : undefined}
//           >
//             <item.Icon className="w-4 h-4 flex-none" />
//             {!collapsed && <span>{item.title}</span>}
//           </NavLink>
//         ))}
//       </nav>

//       <div className="border-t border-gray-200 dark:border-gray-700 p-2">
//         <button className="w-full flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">
//           <Menu className="w-4 h-4" />
//           {!collapsed && <span>More</span>}
//         </button>
//       </div>
//     </aside>
//   );
// }



"use client";

import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  MapPin,
  MessageCircle,
  CalendarDays,
  Bell,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  Building,
  ListChecks,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

type Props = {
  hidden?: boolean;
  collapsed?: boolean;
  onCollapseToggle?: (next: boolean) => void;
};

export default function ShivSenaSidebar({
  hidden = false,
  collapsed: collapsedProp,
  onCollapseToggle,
}: Props) {
  const [localCollapsed, setLocalCollapsed] = useState(false);
  const collapsed = typeof collapsedProp === "boolean" ? collapsedProp : localCollapsed;
  const { theme } = useTheme();

  if (hidden) return null;

  const toggleCollapsed = () => {
    const next = !collapsed;
    onCollapseToggle?.(next);
    if (typeof collapsedProp !== "boolean") setLocalCollapsed(next);
  };

  const menuItems = [
    { id: "dashboard", title: "Dashboard", url: "/dashboard", Icon: LayoutDashboard },
    { id: "taluka", title: "Taluka", url: "/dashboard/taluka", Icon: MapPin },
    { id: "villages", title: "Villages", url: "/dashboard/village", Icon: Users },
    { id: "complaints", title: "Complaints", url: "/dashboard/complaints", Icon: MessageCircle },
    { id: "Department", title: "Department", url: "/dashboard/Department", Icon: Building },
    { id: "ComplaintList", title: "ComplainerList", url: "/dashboard/ComplaintList", Icon: ListChecks },
    { id: "settings", title: "Settings", url: "/dashboard/settings", Icon: Settings },
  ];

  return (
    <aside
      className={`flex flex-col h-screen transition-all duration-300 bg-white dark:bg-gray-900 
        text-gray-700 dark:text-gray-200 border-r border-gray-200 dark:border-gray-700 shadow-lg 
        ${collapsed ? "w-16" : "w-64"}`}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between h-16 border-b border-gray-200 dark:border-gray-700 px-2">
        {!collapsed && <span className="text-xs font-semibold">ShivSena Menu</span>}

        <button
          onClick={toggleCollapsed}
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition hidden md:inline-flex"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* MENU WITHOUT SCROLLBAR */}
      <nav className="flex-1 overflow-hidden p-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.url}
            end={item.url === "/dashboard"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md transition-colors duration-200 mb-1 ${
                isActive
                  ? "bg-orange-100 text-orange-700 dark:bg-orange-700 dark:text-white font-semibold"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`
            }
            title={collapsed ? item.title : undefined}
          >
            <item.Icon className="w-4 h-4 flex-none" />
            {!collapsed && <span>{item.title}</span>}
          </NavLink>
        ))}
      </nav>

      {/* FOOTER */}
      {/* <div className="border-t border-gray-200 dark:border-gray-700 p-2">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition">
          <Menu className="w-4 h-4" />
          {!collapsed && <span>More</span>}
        </button>
      </div> */}
    </aside>
  );
}
