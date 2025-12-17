// // // // // // // // src/components/layout/TopNavbar.tsx
// // // // // // // import React from "react";
// // // // // // // import { NavLink } from "react-router-dom";
// // // // // // // import { Menu, Search, Bell, User, LogOut } from "lucide-react";

// // // // // // // type Props = {
// // // // // // //   title?: string;
// // // // // // //   showSearch?: boolean;
// // // // // // //   onToggleSidebar?: () => void; // called when hamburger pressed (mobile)
// // // // // // //   onLogout?: () => void;
// // // // // // // };

// // // // // // // export default function TopNavbar({
// // // // // // //   title = "ShivSena Portal",
// // // // // // //   showSearch = true,
// // // // // // //   onToggleSidebar,
// // // // // // //   onLogout,
// // // // // // // }: Props) {
// // // // // // //   return (
// // // // // // //     <header className="w-full bg-white border-b">
// // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // // // // //         <div className="flex h-16 items-center justify-between">
// // // // // // //           {/* Left: hamburger + brand */}
// // // // // // //           <div className="flex items-center gap-3">
// // // // // // //             {/* Hamburger (mobile) */}
// // // // // // //             <button
// // // // // // //               onClick={() => onToggleSidebar?.()}
// // // // // // //               aria-label="Toggle sidebar"
// // // // // // //               className="p-2 rounded-md hover:bg-gray-100 md:hidden"
// // // // // // //             >
// // // // // // //               <Menu size={20} />
// // // // // // //             </button>

// // // // // // //             {/* Logo */}
// // // // // // //             <div className="flex items-center gap-3">
// // // // // // //               <div className="h-9 w-9 rounded-md bg-gradient-to-tr from-orange-600 to-amber-400 flex items-center justify-center text-white font-semibold">
// // // // // // //                 एस
// // // // // // //               </div>

// // // // // // //               <div className="hidden sm:block">
// // // // // // //                 <h1 className="text-lg font-semibold leading-none">{title}</h1>
// // // // // // //                 <div className="text-xs text-gray-500">सर्वांचा सहभाग</div>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           </div>

// // // // // // //           {/* Middle: optional search */}
// // // // // // //           {showSearch ? (
// // // // // // //             <div className="flex-1 px-4 hidden md:flex">
// // // // // // //               <div className="w-full max-w-lg">
// // // // // // //                 <label htmlFor="topbar-search" className="sr-only">
// // // // // // //                   Search
// // // // // // //                 </label>
// // // // // // //                 <div className="relative">
// // // // // // //                   <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
// // // // // // //                     <Search size={16} className="text-gray-400" />
// // // // // // //                   </span>
// // // // // // //                   <input
// // // // // // //                     id="topbar-search"
// // // // // // //                     className="block w-full rounded-md border px-3 py-2 pl-9 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
// // // // // // //                     placeholder="Search members, taluka, complaints..."
// // // // // // //                     aria-label="Search"
// // // // // // //                   />
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           ) : (
// // // // // // //             <div className="flex-1" />
// // // // // // //           )}

// // // // // // //           {/* Right: actions */}
// // // // // // //           <div className="flex items-center gap-4">
// // // // // // //             {/* Notifications */}
// // // // // // //             <button
// // // // // // //               className="relative p-2 rounded-md hover:bg-gray-100"
// // // // // // //               aria-label="Notifications"
// // // // // // //             >
// // // // // // //               <Bell size={18} />
// // // // // // //               {/* badge */}
// // // // // // //               <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-semibold leading-none text-white bg-red-600 rounded-full">
// // // // // // //                 3
// // // // // // //               </span>
// // // // // // //             </button>

// // // // // // //             {/* Quick links (desktop) */}
// // // // // // //             <nav className="hidden md:flex items-center gap-2">
// // // // // // //               <NavLink
// // // // // // //                 to="/profile"
// // // // // // //                 className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100 text-sm"
// // // // // // //               >
// // // // // // //                 <User size={16} />
// // // // // // //                 <span className="hidden sm:inline">Profile</span>
// // // // // // //               </NavLink>

// // // // // // //               <button
// // // // // // //                 onClick={() => onLogout?.()}
// // // // // // //                 className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100 text-sm"
// // // // // // //               >
// // // // // // //                 <LogOut size={16} />
// // // // // // //                 <span className="hidden sm:inline">Logout</span>
// // // // // // //               </button>
// // // // // // //             </nav>

// // // // // // //             {/* Mobile: small profile icon */}
// // // // // // //             <div className="md:hidden">
// // // // // // //               <NavLink to="/profile" className="p-2 rounded-md hover:bg-gray-100">
// // // // // // //                 <User size={18} />
// // // // // // //               </NavLink>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </header>
// // // // // // //   );
// // // // // // // }


// // // // // import React from "react";
// // // // // import { Menu, Bell, User, LogOut } from "lucide-react";
// // // // // import { NavLink } from "react-router-dom";

// // // // // type Props = {
// // // // //   title?: string;
// // // // //   showSearch?: boolean;
// // // // //   onToggleSidebar?: () => void;
// // // // //   onLogout?: () => void;
// // // // // };

// // // // // export default function TopNavbar({
// // // // //   title = "ShivSena Portal",
// // // // //   showSearch = true,
// // // // //   onToggleSidebar,
// // // // //   onLogout,
// // // // // }: Props) {
// // // // //   return (
// // // // //     <header className="w-full h-16 bg-white border-b shadow-sm flex items-center">
// // // // //       <div className="flex items-center justify-between w-full px-4">

// // // // //         {/* Left: Hamburger + Logo */}
// // // // //         <div className="flex items-center gap-3">
// // // // //           <button
// // // // //             onClick={onToggleSidebar}
// // // // //             className="p-2 rounded-md hover:bg-gray-100 transition"
// // // // //           >
// // // // //             <Menu size={20} />
// // // // //           </button>

// // // // //           <div className="flex items-center gap-2">
// // // // //             <div className="h-9 w-9 rounded-md bg-gradient-to-tr from-orange-600 to-amber-400 flex items-center justify-center text-white font-bold">
// // // // //               एस
// // // // //             </div>
// // // // //             <h1 className="hidden sm:block text-lg font-semibold">{title}</h1>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Search Bar */}
// // // // //         {showSearch && (
// // // // //           <div className="hidden md:flex flex-1 px-6">
// // // // //             <input
// // // // //               placeholder="Search members, taluka, complaints..."
// // // // //               className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-orange-300"
// // // // //             />
// // // // //           </div>
// // // // //         )}

// // // // //         {/* Right: Icons */}
// // // // //         <div className="flex items-center gap-4">
// // // // //           <button className="relative p-2 rounded-md hover:bg-gray-100 transition">
// // // // //             <Bell size={18} />
// // // // //             <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-red-600 text-white text-xs rounded-full">
// // // // //               3
// // // // //             </span>
// // // // //           </button>

// // // // //           <NavLink
// // // // //             to="/profile"
// // // // //             className="hidden md:flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100"
// // // // //           >
// // // // //             <User size={16} /> Profile
// // // // //           </NavLink>

// // // // //           <button
// // // // //             onClick={onLogout}
// // // // //             className="hidden md:flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100"
// // // // //           >
// // // // //             <LogOut size={16} /> Logout
// // // // //           </button>
// // // // //         </div>

// // // // //       </div>
// // // // //     </header>
// // // // //   );
// // // // // }

// // // // import React from "react";
// // // // import { Menu, Bell, User, LogOut } from "lucide-react";
// // // // import { NavLink } from "react-router-dom";

// // // // type Props = {
// // // //   onToggleSidebar?: () => void;
// // // // };

// // // // export default function TopNavbar({ onToggleSidebar }: Props) {
// // // //   return (
// // // //     <header className="flex items-center justify-between h-16 px-4 bg-white border-b shadow-sm">
      
// // // //       {/* Left: Hamburger + Logo */}
// // // //       <div className="flex items-center gap-3">
// // // //         <button
// // // //           className="p-2 rounded-md hover:bg-gray-100 md:hidden"
// // // //           onClick={onToggleSidebar}
// // // //         >
// // // //           <Menu size={20} />
// // // //         </button>

// // // //         <div className="flex items-center gap-2">
// // // //           <div className="h-9 w-9 rounded-md bg-gradient-to-tr from-orange-600 to-amber-400 flex items-center justify-center text-white font-bold">
// // // //             एस
// // // //           </div>
// // // //           <span className="hidden sm:block font-semibold text-lg">ShivSena Portal</span>
// // // //         </div>
// // // //       </div>

// // // //       {/* Search Bar */}
// // // //       <div className="flex-1 mx-4 hidden md:flex">
// // // //         <input
// // // //           placeholder="Search members, taluka, complaints..."
// // // //           className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-200 shadow-sm focus:ring-2 focus:ring-orange-300"
// // // //         />
// // // //       </div>

// // // //       {/* Right Icons */}
// // // //       <div className="flex items-center gap-4">
// // // //         <button className="relative p-2 rounded-md hover:bg-gray-100 transition">
// // // //           <Bell size={18} />
// // // //           <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-red-600 text-white text-xs rounded-full">
// // // //             3
// // // //           </span>
// // // //         </button>

// // // //         <NavLink
// // // //           to="/profile"
// // // //           className="hidden md:flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100"
// // // //         >
// // // //           <User size={16} /> Profile
// // // //         </NavLink>

// // // //         <button className="hidden md:flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100">
// // // //           <LogOut size={16} /> Logout
// // // //         </button>
// // // //       </div>

// // // //     </header>
// // // //   );
// // // // }



// // // // import React, { useState } from "react";
// // // // import { Menu, Bell, User, LogOut } from "lucide-react";
// // // // import { NavLink } from "react-router-dom";

// // // // type Props = {
// // // //   onToggleSidebar?: () => void;
// // // // };

// // // // export default function TopNavbar({ onToggleSidebar }: Props) {
// // // //   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

// // // //   const handleToggleSidebar = () => {
// // // //     setIsSidebarOpen(!isSidebarOpen);
// // // //     onToggleSidebar?.();
// // // //   };

// // // //   return (
// // // //     <header className="flex items-center justify-between h-16 px-4 bg-gradient-to-r from-orange-500 to-amber-400 shadow-lg text-white">
      
// // // //       {/* Left: Hamburger + Logo */}
// // // //       <div className="flex items-center gap-3">
// // // //         {/* Hamburger */}
// // // //         <button
// // // //           className="p-2 rounded-md hover:bg-white/20 transition md:hidden"
// // // //           onClick={handleToggleSidebar}
// // // //         >
// // // //           <Menu size={24} />
// // // //         </button>

// // // //         {/* Logo */}
// // // //         <div className="flex items-center gap-2 cursor-pointer select-none">
// // // //           <div className="h-10 w-10 rounded-full bg-white text-orange-500 flex items-center justify-center font-bold text-lg shadow-md">
// // // //             एस
// // // //           </div>
// // // //           <span className="hidden sm:block font-bold text-lg tracking-wide">
// // // //             ShivSena Portal
// // // //           </span>
// // // //         </div>
// // // //       </div>

// // // //       {/* Search Bar */}
// // // //       <div className="flex-1 mx-4 hidden md:flex">
// // // //         <input
// // // //           placeholder="Search members, taluka, complaints..."
// // // //           className="w-full max-w-md px-4 py-2 rounded-xl border border-white/30 bg-white/20 text-white placeholder-white/70 shadow-sm focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm transition"
// // // //         />
// // // //       </div>

// // // //       {/* Right Icons */}
// // // //       <div className="flex items-center gap-4">
// // // //         {/* Notifications */}
// // // //         <button className="relative p-2 rounded-full hover:bg-white/20 transition">
// // // //           <Bell size={20} />
// // // //           <span className="absolute -top-1 -right-1 px-2 py-0.5 bg-red-600 text-white text-xs rounded-full animate-pulse">
// // // //             3
// // // //           </span>
// // // //         </button>

// // // //         {/* Profile */}
// // // //         <NavLink
// // // //           to="/profile"
// // // //           className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 transition"
// // // //         >
// // // //           <User size={18} /> Profile
// // // //         </NavLink>

// // // //         {/* Logout */}
// // // //         <button className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 transition">
// // // //           <LogOut size={18} /> Logout
// // // //         </button>
// // // //       </div>

// // // //       {/* Sidebar Overlay for Mobile */}
// // // //       {isSidebarOpen && (
// // // //         <div
// // // //           className="fixed inset-0 bg-black/50 z-40 md:hidden"
// // // //           onClick={handleToggleSidebar}
// // // //         ></div>
// // // //       )}
// // // //     </header>
// // // //   );
// // // // }



// import React, { useState } from "react";
// import { Menu, Bell, User, LogOut } from "lucide-react";
// import { NavLink } from "react-router-dom";

// type Props = {
//   onToggleSidebar?: () => void;
// };

// export default function TopNavbar({ onToggleSidebar }: Props) {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const handleToggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//     onToggleSidebar?.();
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-gradient-to-r from-orange-500 to-amber-400 shadow-lg flex items-center justify-between px-4">
      
//       {/* Left: Hamburger + Logo */}
//       <div className="flex items-center gap-3">
//         <button
//           className="p-2 rounded-md hover:bg-white/20 transition md:hidden"
//           onClick={handleToggleSidebar}
//         >
//           <Menu size={24} />
//         </button>

//         <div className="flex items-center gap-2 cursor-pointer select-none">
//           <div className="h-10 w-10 rounded-full bg-white text-orange-500 flex items-center justify-center font-bold text-lg shadow-md">
//             एस
//           </div>
//           <span className="hidden sm:block font-bold text-lg tracking-wide text-white">
//             ShivSena Portal
//           </span>
//         </div>
//       </div>

//       {/* Search Bar */}
//       {/* <div className="flex-1 mx-4 hidden md:flex">
//         <input
//           placeholder="Search members, taluka, complaints..."
//           className="w-full max-w-md px-4 py-2 rounded-xl border border-white/30 bg-white/20 text-white placeholder-white/70 shadow-sm focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm transition"
//         />
//       </div> */}

//       {/* Right Icons */}
//       <div className="flex items-center gap-4">
//         <button className="relative p-2 rounded-full hover:bg-white/20 transition">
//           <Bell size={20} />
//           <span className="absolute -top-1 -right-1 px-2 py-0.5 bg-red-600 text-white text-xs rounded-full animate-pulse">
//             3
//           </span>
//         </button>

//         <NavLink
//           to="/profile"
//           className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 transition text-white"
//         >
//           <User size={18} /> Profile
//         </NavLink>

//         <button className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 transition text-white">
//           <LogOut size={18} /> Logout
//         </button>
//       </div>
//     </header>
//   );
// }


// import React, { useState } from "react";
// import { Menu, Bell, User, LogOut, X } from "lucide-react";
// import { NavLink } from "react-router-dom";
// import bgSmall from "@/assets/images/image.png";


// type Props = {
//   sidebarHidden?: boolean;      // 👈 NEW PROP
//   onToggleSidebar?: () => void;
// };

// export default function TopNavbar({ sidebarHidden = false, onToggleSidebar }: Props) {
//   const [localToggle, setLocalToggle] = useState(false);

//   const handleToggleSidebar = () => {
//     setLocalToggle(!localToggle);
//     onToggleSidebar?.();
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-gradient-to-r from-orange-500 to-amber-400 shadow-lg flex items-center justify-between px-4">

//       {/* Left: Hamburger + Logo */}
//       <div className="flex items-center gap-3">

//         {/* HAMBURGER ONLY WHEN SIDEBAR IS HIDDEN */}
//         {sidebarHidden && (
//           <button
//             className="p-2 rounded-md hover:bg-white/20 transition"
//             onClick={handleToggleSidebar}
//           >
//             <Menu size={26} className="text-white" />
//           </button>
//         )}

//         {/* OR Show Close Icon if sidebar is open (optional) */}
//         {!sidebarHidden && (
//           <button
//             className="p-2 rounded-md hover:bg-white/20 transition md:hidden"
//             onClick={handleToggleSidebar}
//           >
//             <X size={26} className="text-white" />
//           </button>
//         )}

//         {/* Logo */}
//         <div className="flex items-center gap-2 cursor-pointer select-none">
//           <div className="h-12 w-13 rounded-full bg-white text-orange-500 flex items-center justify-center font-bold text-lg shadow-md">
//             <img
//                         src={bgSmall}
//                         alt="Login Background"
//                         className="w-auto h-full object-cover"
//                         style={{ pointerEvents: "none", userSelect: "none" }}
//                       />
//           </div>

//           <span className="hidden sm:inline-block font-bold text-lg tracking-wide text-white">
//             Dharashiv Lokshabha
//           </span>
//         </div>
//       </div>

//       {/* Right Side Icons */}
//       <div className="flex items-center gap-4">

//         <button className="relative p-2 rounded-full hover:bg-white/20 transition text-white">
//           <Bell size={20} />
//           <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-red-600 text-white text-xs rounded-full animate-pulse">
//             3
//           </span>
//         </button>

//         <NavLink
//           to="/profile"
//           className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 transition text-white"
//         >
//           <User size={18} /> Profile
//         </NavLink>

//         <button className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 transition text-white">
//           <LogOut size={18} /> Logout
//         </button>

//       </div>
//     </header>
//   );
// }


// import React, { useState } from "react";
// import { Menu, Bell, User, LogOut, X, Sun, Moon } from "lucide-react";
// import { NavLink } from "react-router-dom";
// import bgSmall from "@/assets/images/image.png";
// import { useTheme } from "@/context/ThemeContext"; // 👈 import your updated context

// type Props = {
//   sidebarHidden?: boolean;
//   onToggleSidebar?: () => void;
// };

// export default function TopNavbar({ sidebarHidden = false, onToggleSidebar }: Props) {
//   const [localToggle, setLocalToggle] = useState(false);
//   const { theme, toggleTheme } = useTheme(); // 👈 updated to use `theme`

//   const handleToggleSidebar = () => {
//     setLocalToggle(!localToggle);
//     onToggleSidebar?.();
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-gradient-to-r from-orange-500 to-amber-400 shadow-lg flex items-center justify-between px-4">

//       {/* Left: Hamburger + Logo */}
//       <div className="flex items-center gap-3">
//         {sidebarHidden && (
//           <button
//             className="p-2 rounded-md hover:bg-white/20 transition"
//             onClick={handleToggleSidebar}
//           >
//             <Menu size={26} className="text-white" />
//           </button>
//         )}

//         {!sidebarHidden && (
//           <button
//             className="p-2 rounded-md hover:bg-white/20 transition md:hidden"
//             onClick={handleToggleSidebar}
//           >
//             <X size={26} className="text-white" />
//           </button>
//         )}

//         {/* Logo */}
//         <div className="flex items-center gap-2 cursor-pointer select-none">
//           <div className="h-12 w-13 rounded-full bg-white text-orange-500 flex items-center justify-center font-bold text-lg shadow-md">
//             <img
//               src={bgSmall}
//               alt="Login Background"
//               className="w-auto h-full object-cover"
//               style={{ pointerEvents: "none", userSelect: "none" }}
//             />
//           </div>

//           <span className="hidden sm:inline-block font-bold text-lg tracking-wide text-white">
//             Dharashiv Lokshabha
//           </span>
//         </div>
//       </div>

//       {/* Right Side Icons */}
//       <div className="flex items-center gap-4">

//         {/* Theme toggle button */}
//         <button
//           onClick={toggleTheme}
//           className="p-2 rounded-full hover:bg-white/20 transition text-white"
//           title="Toggle dark/light theme"
//         >
//           {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
//         </button>

//         {/* Notifications */}
//         <button className="relative p-2 rounded-full hover:bg-white/20 transition text-white">
//           <Bell size={20} />
//           <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-red-600 text-white text-xs rounded-full animate-pulse">
//             3
//           </span>
//         </button>

//         {/* Profile */}
//         <NavLink
//           to="/profile"
//           className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 transition text-white"
//         >
//           <User size={18} /> Profile
//         </NavLink>

//         {/* Logout */}
//         <button className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 transition text-white">
//           <LogOut size={18} /> Logout
//         </button>

//       </div>
//     </header>
//   );
// }

// import React, { useState } from "react";
// import { Menu, X, Sun, Moon, Bell, User, LogOut } from "lucide-react";
// import { NavLink } from "react-router-dom";
// import { useTheme } from "@/context/ThemeContext";
// import bgSmall from "@/assets/images/image.png";

// type Props = {
//   sidebarHidden?: boolean;
//   onToggleSidebar?: () => void;
// };

// export default function TopNavbar({ sidebarHidden = false, onToggleSidebar }: Props) {
//   const [localToggle, setLocalToggle] = useState(false);
//   const { theme, toggleTheme } = useTheme();

//   const handleToggleSidebar = () => {
//     setLocalToggle(!localToggle);
//     onToggleSidebar?.();
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-between px-4 bg-gradient-to-r from-orange-500 to-amber-400 dark:from-gray-800 dark:to-gray-900 shadow-lg transition-colors duration-300">
//       {/* Left: Hamburger + Logo */}
//       <div className="flex items-center gap-3">
//         {sidebarHidden ? (
//           <button
//             className="p-2 rounded-md hover:bg-white/20 dark:hover:bg-gray-700 transition"
//             onClick={handleToggleSidebar}
//           >
//             <Menu size={26} className="text-white dark:text-gray-200" />
//           </button>
//         ) : (
//           <button
//             className="p-2 rounded-md hover:bg-white/20 dark:hover:bg-gray-700 transition md:hidden"
//             onClick={handleToggleSidebar}
//           >
//             <X size={26} className="text-white dark:text-gray-200" />
//           </button>
//         )}

//         {/* Logo */}
//         <div className="flex items-center gap-2 cursor-pointer select-none">
//           <div className="h-12 w-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-md">
//             <img
//               src={bgSmall}
//               alt="Logo"
//               className="w-auto h-full object-cover pointer-events-none select-none"
//             />
//           </div>
//           <span className="hidden sm:inline-block font-bold text-lg tracking-wide text-white dark:text-gray-200">
//             Dharashiv Loksabha
//           </span>
//         </div>
//       </div>

//       {/* Right Side Icons */}
//       <div className="flex items-center gap-4">
//         {/* Theme toggle */}
//         <button
//           onClick={toggleTheme}
//           className="p-2 rounded-full hover:bg-white/20 dark:hover:bg-gray-700 transition text-white dark:text-gray-200"
//         >
//           {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
//         </button>

//         {/* Notifications */}
//         <button className="relative p-2 rounded-full hover:bg-white/20 dark:hover:bg-gray-700 transition text-white dark:text-gray-200">
//           <Bell size={20} />
//           <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-red-600 text-white text-xs rounded-full animate-pulse">
//             3
//           </span>
//         </button>

//         {/* Profile */}
//         <NavLink
//           to="/profile"
//           className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 dark:hover:bg-gray-700 transition text-white dark:text-gray-200"
//         >
//           <User size={18} /> Profile
//         </NavLink>

//         {/* Logout */}
//         <button className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 dark:hover:bg-gray-700 transition text-white dark:text-gray-200">
//           <LogOut size={18} /> Logout
//         </button>
//       </div>
//     </header>
//   );
// }



import React, { useState, useRef, useEffect } from "react";
import { Menu, X, Sun, Moon, Bell, User, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "@/context/ThemeContext";
import bgSmall from "@/assets/images/image.png";

type Props = {
  sidebarHidden?: boolean;
  onToggleSidebar?: () => void;
};

export default function TopNavbar({
  sidebarHidden = false,
  onToggleSidebar,
}: Props) {
  const [localToggle, setLocalToggle] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "New complaint submitted", read: false },
    { id: 2, text: "Department updated", read: false },
    { id: 3, text: "Village mapping completed", read: false },
  ]);

  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const notifRef = useRef<HTMLDivElement>(null);

  /* ================= SIDEBAR ================= */
  const handleToggleSidebar = () => {
    setLocalToggle(!localToggle);
    onToggleSidebar?.();
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.removeItem("token"); // or user data
    localStorage.removeItem("user");

    navigate("/login");
  };

  /* ================= NOTIFICATIONS ================= */
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, read: true }))
    );
  };

  /* close notification dropdown on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 flex items-center justify-between px-4 bg-gradient-to-r from-orange-500 to-amber-400 dark:from-gray-800 dark:to-gray-900 shadow-lg">
      {/* ================= LEFT ================= */}
      <div className="flex items-center gap-3">
        <button
          className="p-2 rounded-md hover:bg-white/20 dark:hover:bg-gray-700 transition"
          onClick={handleToggleSidebar}
        >
          {sidebarHidden ? (
            <Menu size={26} className="text-white" />
          ) : (
            <X size={26} className="text-white md:hidden" />
          )}
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2 select-none cursor-pointer">
          <div className="h-12 w-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-md">
            <img
              src={bgSmall}
              alt="Logo"
              className="h-full object-cover"
            />
          </div>
          <span className="hidden sm:block font-bold text-lg text-white">
            Dharashiv Loksabha
          </span>
        </div>
      </div>

      {/* ================= RIGHT ================= */}
      <div className="flex items-center gap-4">
        {/* Theme */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-white/20 dark:hover:bg-gray-700 transition text-white"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(prev => !prev)}
            className="relative p-2 rounded-full hover:bg-white/20 dark:hover:bg-gray-700 transition text-white"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-red-600 text-xs rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              <div className="flex justify-between items-center px-4 py-2 border-b dark:border-gray-700">
                <span className="font-semibold">Notifications</span>
                <button
                  onClick={markAllRead}
                  className="text-sm text-blue-600 hover:underline"
                >
                  Mark all read
                </button>
              </div>

              {notifications.length === 0 ? (
                <p className="p-4 text-sm text-gray-500">No notifications</p>
              ) : (
                notifications.map(n => (
                  <div
                    key={n.id}
                    className={`px-4 py-2 text-sm border-b dark:border-gray-700 ${
                      n.read ? "text-gray-400" : "font-medium"
                    }`}
                  >
                    {n.text}
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Profile */}
        <NavLink
          to="/profile"
          className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 dark:hover:bg-gray-700 transition text-white"
        >
          <User size={18} /> Profile
        </NavLink>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="hidden md:flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-white/20 dark:hover:bg-gray-700 transition text-white"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </header>
  );
}
