

// // "use client";

// // import React, { useState, useEffect, useRef } from "react";
// // import { LayoutDashboard, Bell, User, Sun, Moon } from "lucide-react";
// // import { useAuth } from "@/context/AuthContext";
// // import axios from "axios";
// // const API_URL = import.meta.env.VITE_API_URL as string;

// // type Props = {
// //   sidebarHidden?: boolean;
// //   onToggleSidebar: () => void;
// // };

// // export default function TopNavbar({ onToggleSidebar }: Props) {
// //   const { token, logout, isAuthenticated } = useAuth();

// //   const [theme, setTheme] = useState<"light" | "dark">("light");
// //   const [showProfile, setShowProfile] = useState(false);
// //   const profileRef = useRef<HTMLDivElement | null>(null);

// //   const [admin, setAdmin] = useState<{
// //     adminId?: string;
// //     name?: string;
// //     email?: string;
// //     phone?: string;
// //     role?: string;
// //   } | null>(null);

// //   // ================= LOAD ADMIN =================
// //   useEffect(() => {
// //     if (!isAuthenticated) {
// //       setAdmin(null);
// //       return;
// //     }

// //     const stored = localStorage.getItem("admin");
// //     if (!stored || stored === "undefined" || stored === "null") return;

// //     try {
// //       const parsed = JSON.parse(stored);
// //       setAdmin(parsed);
// //     } catch {
// //       localStorage.removeItem("admin");
// //       setAdmin(null);
// //     }
// //   }, [isAuthenticated, token]); // ✅ refresh on token change

// //   // ================= FETCH PROFILE FROM BACKEND =================
// //   useEffect(() => {
// //     const fetchAdminProfile = async () => {
// //       if (!token) return;

// //       const stored = localStorage.getItem("admin");
// //       if (!stored) return;

// //       let parsed: any;
// //       try {
// //         parsed = JSON.parse(stored);
// //       } catch {
// //         localStorage.removeItem("admin");
// //         return;
// //       }

// //       if (!parsed?.adminId) return;

// //       try {
// //         const res = await axios.get(`${API_URL}/admin/id/${parsed.adminId}`, {
// //           headers: { Authorization: `Bearer ${token}` },
// //         });

// //         const updated = {
// //           adminId: res.data.adminId,
// //           name: res.data.name,
// //           email: res.data.email,
// //           phone: res.data.phone,
// //           role: res.data.role,
// //         };

// //         setAdmin(updated);
// //         localStorage.setItem("admin", JSON.stringify(updated));
// //       } catch (error) {
// //         console.error("Failed to fetch admin profile", error);
// //       }
// //     };

// //     if (isAuthenticated) fetchAdminProfile();
// //   }, [isAuthenticated, token]);

// //   // ================= DROPDOWN CLICK OUTSIDE =================
// //   useEffect(() => {
// //     const handleClickOutside = (e: MouseEvent) => {
// //       if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
// //         setShowProfile(false);
// //       }
// //     };
// //     document.addEventListener("mousedown", handleClickOutside);
// //     return () => document.removeEventListener("mousedown", handleClickOutside);
// //   }, []);

// //   const toggleTheme = () => {
// //     const newTheme = theme === "light" ? "dark" : "light";
// //     setTheme(newTheme);
// //     localStorage.setItem("theme", newTheme);
// //     document.documentElement.classList.toggle("dark", newTheme === "dark");
// //   };

// //   return (
// //     <nav className="w-full h-16 bg-orange-400 dark:bg-blue-950 dark:text-white text-white rounded-[15px] shadow-lg flex items-center px-6 justify-between">
// //   <div className="flex items-center gap-4">
// //     <button onClick={onToggleSidebar} className="p-2 rounded-lg">
// //       <LayoutDashboard className="w-6 h-6" />
// //     </button>
// //     <span className="text-xl font-bold">DHARASHIV</span>
// //   </div>

// //   <div className="flex items-center gap-6">
// //     <button onClick={toggleTheme} className="p-2 rounded-full">
// //       {theme === "light" ? <Moon /> : <Sun />}
// //     </button>

// //     <Bell className="w-6 h-6" />

// //     <div
// //       ref={profileRef}
// //       className="relative cursor-pointer"
// //       onClick={() => setShowProfile((p) => !p)}
// //     >
// //       <div className="flex items-center gap-3 py-1.5 px-4 rounded-xl shadow-sm
// //         bg-white dark:bg-transparent
// //         text-gray-900 dark:text-blue-200"
// //       >
// //         <div className="hidden sm:block">
// //           <p className="text-xs font-bold">{admin?.name || "Guest"}</p>
// //           <p className="text-[10px]">{admin?.email || "No email"}</p>
// //         </div>
// //         <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
// //           <User />
// //         </div>
// //       </div>

// //       {showProfile && (
// //             <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-2xl shadow-xl border dark:border-gray-700 p-4 z-50">
// //               <p className="text-sm font-semibold">Admin Profile</p>
// //               <hr className="my-2 dark:border-gray-700" />
// //               <div className="space-y-2 text-sm">
// //                 <p>
// //                   <span className="font-semibold">Name: </span>
// //                   {admin?.name || "Guest"}
// //                 </p>
// //                 <p>
// //                   <span className="font-semibold">Email: </span>
// //                   {admin?.email || "No email"}
// //                 </p>
// //                 <p>
// //                   <span className="font-semibold">Phone: </span>
// //                   {admin?.phone || "No phone"}
// //                 </p>
// //                 <p>
// //                   <span className="font-semibold">Role: </span>
// //                   {admin?.role || "—"}
// //                 </p>
// //               </div>
// //               <hr className="my-2 dark:border-gray-700" />
// //               <button
// //                 className="w-full text-sm py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white"
// //                 onClick={logout} // logout via AuthContext
// //               >
// //                 Logout
// //               </button>
// //             </div>
// //           )}
// // </div>
// //   </div>
// // </nav>
// //   );
// // }


// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { LayoutDashboard, Bell, User, Sun, Moon } from "lucide-react";
// import { useAuth } from "@/context/AuthContext";
// import axios from "axios";

// const API_URL = import.meta.env.VITE_API_URL as string;

// type Props = {
//   sidebarHidden?: boolean;
//   onToggleSidebar: () => void;
// };

// export default function TopNavbar({ onToggleSidebar }: Props) {
//   const { token, logout, isAuthenticated } = useAuth();

//   const [theme, setTheme] = useState<"light" | "dark">("light");
//   const [showProfile, setShowProfile] = useState(false);
//   const profileRef = useRef<HTMLDivElement | null>(null);

//   const [admin, setAdmin] = useState<{
//     adminId?: string;
//     name?: string;
//     email?: string;
//     phone?: string;
//     role?: string;
//   } | null>(null);

//   // ================= LOAD ADMIN FROM LOCAL STORAGE =================
//   useEffect(() => {
//     if (!isAuthenticated) {
//       setAdmin(null);
//       return;
//     }

//     const stored = localStorage.getItem("admin");
//     if (!stored || stored === "undefined" || stored === "null") return;

//     try {
//       const parsed = JSON.parse(stored);
//       setAdmin(parsed);
//     } catch {
//       localStorage.removeItem("admin");
//       setAdmin(null);
//     }
//   }, [isAuthenticated, token]);

//   // ================= FETCH ADMIN PROFILE FROM BACKEND =================
//   useEffect(() => {
//     const fetchAdminProfile = async () => {
//       if (!token) return;

//       const stored = localStorage.getItem("admin");
//       if (!stored) return;

//       let parsed: any;
//       try {
//         parsed = JSON.parse(stored);
//       } catch {
//         localStorage.removeItem("admin");
//         return;
//       }

//       if (!parsed?.adminId) return;

//       try {
//         const res = await axios.get(`${API_URL}/admin/id/${parsed.adminId}`, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         const updated = {
//           adminId: res.data.adminId,
//           name: res.data.name,
//           email: res.data.email,
//           phone: res.data.phone,
//           role: res.data.role,
//         };

//         setAdmin(updated);
//         localStorage.setItem("admin", JSON.stringify(updated));
//       } catch (error) {
//         console.error("Failed to fetch admin profile", error);
//       }
//     };

//     if (isAuthenticated) fetchAdminProfile();
//   }, [isAuthenticated, token]);

//   // ================= DROPDOWN CLICK OUTSIDE =================
//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
//         setShowProfile(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // ================= THEME TOGGLE =================
//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light";
//     setTheme(newTheme);
//     localStorage.setItem("theme", newTheme);
//     document.documentElement.classList.toggle("dark", newTheme === "dark");
//   };

//   return (
//     <nav className="w-full h-16 bg-orange-400 dark:bg-blue-950 dark:text-white text-white rounded-[15px] shadow-lg flex items-center px-6 justify-between">
//       {/* Left: Sidebar Toggle & Brand */}
//       <div className="flex items-center gap-4">
//         <button onClick={onToggleSidebar} className="p-2 rounded-lg hover:bg-orange-500/20">
//           <LayoutDashboard className="w-6 h-6" />
//         </button>
//         <span className="text-xl font-bold">DHARASHIV</span>
//       </div>

//       {/* Right: Actions */}
//       <div className="flex items-center gap-6">
//         {/* Theme Toggle */}
//         <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition">
//           {theme === "light" ? <Moon /> : <Sun />}
//         </button>

//         {/* Notifications */}
//         <Bell className="w-6 h-6 cursor-pointer hover:text-gray-200 transition" />

//         {/* Profile Dropdown */}
//         <div ref={profileRef} className="relative cursor-pointer">
//           <div
//             onClick={() => setShowProfile((p) => !p)}
//             className="flex items-center gap-3 py-1.5 px-4 rounded-xl shadow-sm
//               bg-white dark:bg-transparent
//               text-gray-900 dark:text-blue-200 hover:bg-orange-100 dark:hover:bg-blue-900 transition"
//           >
//             <div className="hidden sm:block">
//               <p className="text-xs font-bold">{admin?.name || "Guest"}</p>
//               <p className="text-[10px]">{admin?.email || "No email"}</p>
//             </div>
//             <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
//               <User />
//             </div>
//           </div>

//           {/* Popup */}
//           {showProfile && (
//             <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-2xl shadow-xl border dark:border-gray-700 p-4 z-50">
//               <p className="text-sm font-semibold">Admin Profile</p>
//               <hr className="my-2 dark:border-gray-700" />
//               <div className="space-y-2 text-sm">
//                 <p>
//                   <span className="font-semibold">Name: </span>
//                   {admin?.name || "Guest"}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Email: </span>
//                   {admin?.email || "No email"}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Phone: </span>
//                   {admin?.phone || "No phone"}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Role: </span>
//                   {admin?.role || "—"}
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
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api"; // ✅ use your deployed backend

type Props = {
  sidebarHidden?: boolean;
  onToggleSidebar: () => void;
};

export default function TopNavbar({ onToggleSidebar }: Props) {
  const { token, logout, isAuthenticated } = useAuth();

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  const [admin, setAdmin] = useState<{
    adminId?: string;
    name?: string;
    email?: string;
    phone?: string;
    role?: string;
  } | null>(null);

  // ================= LOAD ADMIN FROM LOCAL STORAGE =================
  useEffect(() => {
    if (!isAuthenticated) {
      setAdmin(null);
      return;
    }

    const stored = localStorage.getItem("admin");
    if (!stored || stored === "undefined" || stored === "null") return;

    try {
      const parsed = JSON.parse(stored);
      setAdmin(parsed);
    } catch {
      localStorage.removeItem("admin");
      setAdmin(null);
    }
  }, [isAuthenticated, token]);

  // ================= FETCH ADMIN PROFILE FROM DEPLOYED BACKEND =================
  useEffect(() => {
    const fetchAdminProfile = async () => {
      if (!token) return;

      const stored = localStorage.getItem("admin");
      if (!stored) return;

      let parsed: any;
      try {
        parsed = JSON.parse(stored);
      } catch {
        localStorage.removeItem("admin");
        return;
      }

      if (!parsed?.adminId) return;

      try {
        // ✅ Use your Axios instance that points to Render backend
        const res = await api.get(`/admin/id/${parsed.adminId}`);

        const updated = {
          adminId: res.data.adminId,
          name: res.data.name,
          email: res.data.email,
          phone: res.data.phone,
          role: res.data.role,
        };

        setAdmin(updated);
        localStorage.setItem("admin", JSON.stringify(updated));
      } catch (error) {
        console.error("Failed to fetch admin profile", error);
      }
    };

    if (isAuthenticated) fetchAdminProfile();
  }, [isAuthenticated, token]);

  // ================= DROPDOWN CLICK OUTSIDE =================
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ================= THEME TOGGLE =================
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <nav className="w-full h-16 bg-orange-400 dark:bg-blue-950 dark:text-white text-white rounded-[15px] shadow-lg flex items-center px-6 justify-between">
      {/* Left: Sidebar Toggle & Brand */}
      <div className="flex items-center gap-4">
        <button onClick={onToggleSidebar} className="p-2 rounded-lg hover:bg-orange-500/20">
          <LayoutDashboard className="w-6 h-6" />
        </button>
        <span className="text-xl font-bold">DHARASHIV</span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-6">
        {/* Theme Toggle */}
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-white/20 dark:hover:bg-white/10 transition">
          {theme === "light" ? <Moon /> : <Sun />}
        </button>

        {/* Notifications */}
        <Bell className="w-6 h-6 cursor-pointer hover:text-gray-200 transition" />

        {/* Profile Dropdown */}
        <div ref={profileRef} className="relative cursor-pointer">
          <div
            onClick={() => setShowProfile((p) => !p)}
            className="flex items-center gap-3 py-1.5 px-4 rounded-xl shadow-sm
              bg-white dark:bg-transparent
              text-gray-900 dark:text-blue-200 hover:bg-orange-100 dark:hover:bg-blue-900 transition"
          >
            <div className="hidden sm:block">
              <p className="text-xs font-bold">{admin?.name || "Guest"}</p>
              <p className="text-[10px]">{admin?.email || "No email"}</p>
            </div>
            <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
              <User />
            </div>
          </div>

          {/* Popup */}
          {showProfile && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-2xl shadow-xl border dark:border-gray-700 p-4 z-50">
              <p className="text-sm font-semibold">Admin Profile</p>
              <hr className="my-2 dark:border-gray-700" />
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">Name: </span>
                  {admin?.name || "Guest"}
                </p>
                <p>
                  <span className="font-semibold">Email: </span>
                  {admin?.email || "No email"}
                </p>
                <p>
                  <span className="font-semibold">Phone: </span>
                  {admin?.phone || "No phone"}
                </p>
                <p>
                  <span className="font-semibold">Role: </span>
                  {admin?.role || "—"}
                </p>
              </div>
              <hr className="my-2 dark:border-gray-700" />
              <button
                className="w-full text-sm py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition"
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
