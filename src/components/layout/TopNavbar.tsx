// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { LayoutDashboard, Bell, User, Sun, Moon } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// interface StoredAdmin {
//   _id: string;
//   name?: string;
//   email?: string;
//   phone?: string;
//   role?: string;
// }

// type Props = {
//   sidebarHidden?: boolean;
//   onToggleSidebar: () => void;
// };

// export default function TopNavbar({ onToggleSidebar }: Props) {
//   const navigate = useNavigate();
//   const [theme, setTheme] = useState<"light" | "dark">("light");
//   const [showProfile, setShowProfile] = useState(false);
//   const profileRef = useRef<HTMLDivElement | null>(null);
//   const [admin, setAdmin] = useState<StoredAdmin>({
//     _id: "",
//     name: "Guest",
//     email: "No email",
//     phone: "N/A",
//     role: "admin",
//   });

//   // Load admin safely from localStorage
//   useEffect(() => {
//     const stored = localStorage.getItem("admin");
//     if (!stored || stored === "undefined" || stored === "null") return;
//     try {
//       const parsed = JSON.parse(stored);
//       setAdmin(parsed);
//     } catch {
//       localStorage.removeItem("admin");
//     }
//   }, []);

//   // Close profile dropdown
//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
//         setShowProfile(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light";
//     setTheme(newTheme);
//     localStorage.setItem("theme", newTheme);
//     document.documentElement.classList.toggle("dark", newTheme === "dark");
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("refreshToken");
//     localStorage.removeItem("role");
//     localStorage.removeItem("admin");
//     navigate("/login", { replace: true });
//   };

//   return (
//     <nav className="w-full h-16 bg-orange-400 dark:bg-blue-950 dark:text-white text-white rounded-[15px] shadow-lg flex items-center px-6 justify-between">
//       <div className="flex items-center gap-4">
//         <button onClick={onToggleSidebar} className="p-2 rounded-lg hover:bg-orange-500/20">
//           <LayoutDashboard className="w-6 h-6" />
//         </button>
//         <span className="text-xl font-bold">DHARASHIV</span>
//       </div>

//       <div className="flex items-center gap-6">
//         <button
//           onClick={toggleTheme}
//           className="p-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition"
//         >
//           {theme === "light" ? <Moon /> : <Sun />}
//         </button>
//         <Bell className="w-6 h-6 cursor-pointer hover:text-gray-200 transition" />

//         <div ref={profileRef} className="relative cursor-pointer">
//           <div
//             onClick={() => setShowProfile((p) => !p)}
//             className="flex items-center gap-3 py-1.5 px-4 rounded-xl shadow-sm bg-white dark:bg-transparent text-gray-900 dark:text-blue-200 hover:bg-orange-100 dark:hover:bg-blue-900 transition"
//           >
//             <div className="hidden sm:block">
//               <p className="text-xs font-bold">{admin.role}</p>
//               <p className="text-[10px]">{admin.email}</p>
//             </div>
//             <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
//               <User />
//             </div>
//           </div>

//           {showProfile && (
//             <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-2xl shadow-xl border dark:border-gray-700 p-4 z-50">
//               <p className="text-sm font-semibold">Login Profile</p>
//               <hr className="my-2 dark:border-gray-700" />
//               <div className="space-y-2 text-sm">
//                 <p>
//                   <span className="font-semibold">Name: </span>
//                   {admin.name}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Email: </span>
//                   {admin.email}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Phone: </span>
//                   {admin.phone}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Role: </span>
//                   {admin.role}
//                 </p>
//               </div>
//               <hr className="my-2 dark:border-gray-700" />
//               <button
//                 className="w-full text-sm py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition"
//                 onClick={logout}
//               >
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }
"use client";

import React, { useState, useEffect, useRef } from "react";
import { LayoutDashboard, Bell, User, Sun, Moon } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface StoredAdmin {
  _id: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
}

type Props = {
  sidebarHidden?: boolean;
  onToggleSidebar: () => void;
};

export default function TopNavbar({ onToggleSidebar }: Props) {
  const navigate = useNavigate();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  // ✅ THIS HANDLES THE INITIAL LOAD INSTANTLY
  const [admin] = useState<StoredAdmin>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("admin");
      if (stored && stored !== "undefined" && stored !== "null") {
        try {
          return JSON.parse(stored);
        } catch (e) {
          return { _id: "", name: " ", email: "", phone: " ", role: "admin" };
        }
      }
    }
    return { _id: "", name: "Admin", email: "", phone: " ", role: "admin" };
  });

  console.log(admin);

  // ❌ REMOVED: The useEffect that was calling setAdmin is gone.
  // This satisfies ESLint and prevents double-rendering.

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="w-full h-16 bg-orange-400 dark:bg-blue-950 dark:text-white text-white rounded-[15px] shadow-lg flex items-center px-6 justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-orange-500/20"
        >
          <LayoutDashboard className="w-6 h-6" />
        </button>
        <span className="text-xl font-bold">DHARASHIV</span>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-white/20 transition"
        >
          {theme === "light" ? <Moon /> : <Sun />}
        </button>
        <Bell className="w-6 h-6 cursor-pointer hover:text-gray-200 transition" />

        <div ref={profileRef} className="relative cursor-pointer">
          <div
            onClick={() => setShowProfile((p) => !p)}
            className="flex items-center gap-3 py-1.5 px-4 rounded-xl shadow-sm bg-white dark:bg-transparent text-gray-900 dark:text-blue-200 hover:bg-orange-100 dark:hover:bg-blue-900 transition"
          >
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold uppercase">{admin.role}</p>
              <p className="text-[10px]">{admin.email}</p>
            </div>
            <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center text-orange-600 dark:text-white">
              <User size={18} />
            </div>
          </div>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-2xl shadow-xl border dark:border-gray-700 p-4 z-50">
              <p className="text-sm font-semibold mb-2">Login Profile</p>
              <hr className="my-2 dark:border-gray-700" />
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold text-gray-500">Name:</span>{" "}
                  {admin.name}
                </p>
                <p>
                  <span className="font-semibold text-gray-500">Email:</span>{" "}
                  {admin.email}
                </p>
                <p>
                  {/* <span className="font-semibold text-gray-500">Phone:</span>{" "}
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    {/* Display phone if it exists, otherwise show N/A }
                    {admin.phone && admin.phone !== "N/A" ? admin.phone : "N/A"}
                  </span> */}
                </p>
                <p>
                  <span className="font-semibold text-gray-500">Role:</span>{" "}
                  {admin.role}
                </p>
              </div>
              <hr className="my-3 dark:border-gray-700" />
              <button
                className="w-full text-sm py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition font-bold"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
