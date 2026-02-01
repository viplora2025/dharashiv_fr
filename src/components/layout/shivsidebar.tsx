
// "use client";
// import React from "react";
// import { NavLink } from "react-router-dom";
// import {
//   LayoutDashboard, MapPin, MessageCircle, 
//   Building, ListChecks, Users, LogOut,
//   ChevronLeft, ChevronRight
// } from "lucide-react";
// import { logout } from "@/utils/auth";


// type Props = {
//   hidden?: boolean;
//   collapsed?: boolean;
//   onCollapseToggle?: (next: boolean) => void;
//   theme?: "light" | "dark"; // optional theme prop
// };

// export default function ShivSenaSidebar({
//   hidden = false,
//   collapsed = false,
//   onCollapseToggle,
// }: Props) {
//   if (hidden) return null;

//   const menuItems = [
//     { id: "dashboard", title: "Dashboard", url: "/dashboard", Icon: LayoutDashboard },
//     { id: "taluka", title: "Taluka", url: "/dashboard/taluka", Icon: MapPin },
//     { id: "complaints", title: "Complaints", url: "/dashboard/complaints", Icon: MessageCircle },
//     { id: "department", title: "Department", url: "/dashboard/Department", Icon: Building },
//     {id:"events", title:"Events", url:"/dashboard/events", Icon: MapPin},
//     { id: "complainerlist", title: "Complainer List", url: "/dashboard/ComplaintList", Icon: ListChecks },
//     { id: "Adminlist", title: "Admin List", url: "/dashboard/Adminlist", Icon: Users },
//     { id: "visitor", title: "Visitor", url: "/dashboard/visitor", Icon: Users },
//   //  { id: "loginout", title: "Login/Logout", url: "/login", Icon: LogOut },
//   ];

//   return (
//     <aside
//       className={`transition-all duration-300
//         bg-gradient-to-b from-orange-400 to-orange-500 dark:from-blue-950 dark:to-blue-950
//     dark:border-white/10  dark:bg-blue-900/60
//     dark:border-white/10
//         text-white dark:text-gray-100 shadow-xl h-full rounded-[15px] flex flex-col relative
//         ${collapsed ? "w-20" : "w-56"}`}
//     >
//       <div className="py-8" /> {/* Top Spacer */}

//       <nav className="flex-1 flex flex-col gap-1 pr-4">
//         {menuItems.map((item) => (
//           <NavLink
//             key={item.id}
//             to={item.url}
//             end={item.url === "/dashboard"}
//             className={({ isActive }) =>
//               `group relative flex items-center gap-4 py-3 px-6 transition-all duration-300
//                ${isActive
//                   ? "bg-white text-orange-600 dark:bg-gray-700 dark:text-white rounded-r-full shadow-md translate-x-1"
//                   : "text-white/80 dark:text-gray-300 hover:text-white hover:dark:text-gray-100 hover:bg-white/10 dark:hover:bg-gray-700 rounded-r-full"
//                }`
//             }
//           >
//             {({ isActive }) => (
//               <>
//                 {isActive && <div className="absolute left-0 w-2 h-full bg-white dark:bg-white" />}

//                 <item.Icon className={`w-5 h-5 ${isActive ? "text-orange-600 dark:text-white" : ""}`} />

//                 {!collapsed && (
//                   <span className="text-sm font-semibold tracking-tight">
//                     {item.title}
//                   </span>
//                 )}
//               </>
//             )}
//           </NavLink>
//         ))}
//       </nav>

//      {/* ===== LOGOUT BUTTON ===== */}
// <div className="px-4 pb-4">
//  <button
//   onClick={logout} // <- this will call the function from utils/auth.ts
//   className="w-full flex items-center gap-3 py-3 px-4 
//              bg-white/15 hover:bg-white/25
//              dark:bg-gray-700/30 dark:hover:bg-gray-700/50
//              rounded-xl transition-all"
// >
//   <LogOut className="w-5 h-5" />
//   {!collapsed && (
//     <span className="font-semibold text-sm">Logout</span>
//   )}
// </button>

// </div>

// {/* ===== COLLAPSE TOGGLE ===== */}
// <div className="pb-8 flex justify-center">
//   <button
//     onClick={() => onCollapseToggle?.(!collapsed)}
//     className="p-2 rounded-full bg-white/20 dark:bg-gray-700/30 hover:bg-white/30 dark:hover:bg-gray-700 transition-colors"
//   >
//     {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
//   </button>
// </div>

//     </aside>
//   );
// }
"use client";
import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, MapPin, MessageCircle, 
  Building, ListChecks, Users, LogOut,
  ChevronLeft, ChevronRight, Calendar
} from "lucide-react";
import { logout } from "@/utils/auth";

export default function ShivSenaSidebar({ hidden = false, collapsed = false, onCollapseToggle }: any) {
  if (hidden) return null;

  const storedAdmin = typeof window !== "undefined" ? localStorage.getItem("admin") : null;
  const role = storedAdmin ? JSON.parse(storedAdmin).role : "staff";

  const menuItems = [
    // Staff Removed from these two
    { id: "dashboard", title: "Dashboard", url: "/dashboard", Icon: LayoutDashboard, roles: ["superadmin", "admin"] },
    { id: "complaints", title: "Complaints", url: "/dashboard/complaints", Icon: MessageCircle, roles: ["superadmin", "admin"] },
    
    // Staff can only see these
    { id: "visitor", title: "Visitor", url: "/dashboard/visitor", Icon: Users, roles: ["superadmin", "admin", "staff"] },
    { id: "events", title: "Events", url: "/dashboard/events", Icon: Calendar, roles: ["superadmin", "admin", "staff"] },
    
    // Restricted
    { id: "complainerlist", title: "Complainer List", url: "/dashboard/ComplaintList", Icon: ListChecks, roles: ["superadmin", "admin"] },
    { id: "taluka", title: "Taluka", url: "/dashboard/taluka", Icon: MapPin, roles: ["superadmin", "admin"] },
    { id: "department", title: "Department", url: "/dashboard/Department", Icon: Building, roles: ["superadmin", "admin"] },
    { id: "Adminlist", title: "Admin List", url: "/dashboard/Adminlist", Icon: Users, roles: ["superadmin"] },
  ];

  return (
    <aside className={`transition-all duration-300 bg-gradient-to-b from-orange-400 to-orange-500 dark:from-blue-950 dark:to-blue-950 text-white shadow-xl h-full rounded-[15px] flex flex-col ${collapsed ? "w-20" : "w-60"}`}>
      <div className="py-8" /> 
      <nav className="flex-1 flex flex-col gap-1 pr-4">
        {menuItems.map((item) => {
          if (!item.roles.includes(role)) return null;
          return (
            <NavLink key={item.id} to={item.url} end={item.url === "/dashboard"}
              className={({ isActive }) => `group relative flex items-center gap-4 py-3 px-6 transition-all ${isActive ? "bg-white text-orange-600 dark:bg-gray-700 dark:text-white rounded-r-full shadow-md translate-x-1" : "text-white/80 hover:bg-white/10 rounded-r-full"}`}>
              {({ isActive }) => (
                <>
                  {isActive && <div className="absolute left-0 w-2 h-full bg-white" />}
                  <item.Icon className="w-5 h-5" />
                  {!collapsed && <span className="text-sm font-semibold whitespace-nowrap">{item.title}</span>}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
      <div className="px-4 pb-4">
        <button onClick={logout} className="w-full flex items-center gap-3 py-3 px-4 bg-white/15 hover:bg-white/25 rounded-xl transition-all">
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="font-semibold text-sm">Logout</span>}
        </button>
      </div>
    </aside>
  );
}