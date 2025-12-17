// // // // // // // // // // src/layout/AppLayout.tsx

// // // // // // // // // import React from "react";
// // // // // // // // // import TopNavbar from "./TopNavbar";
// // // // // // // // // import ShivSenaSidebar from "./shivsidebar";

// // // // // // // // // export default function AppLayout({ children }: { children: React.ReactNode }) {
// // // // // // // // //   return (
// // // // // // // // //     <div className="flex flex-col h-screen bg-gray-50">

// // // // // // // // //       {/* NAVBAR (STICKY TOP) */}
// // // // // // // // //       <header className="sticky top-0 z-50 bg-white shadow">
// // // // // // // // //         <TopNavbar />
// // // // // // // // //       </header>

// // // // // // // // //       {/* MAIN BODY: SIDEBAR + CONTENT */}
// // // // // // // // //       <div className="flex flex-1 overflow-hidden">

// // // // // // // // //         {/* SIDEBAR (LEFT) */}
// // // // // // // // //         <aside className="h-full shrink-0 border-r bg-white shadow-sm">
// // // // // // // // //           <ShivSenaSidebar />
// // // // // // // // //         </aside>

// // // // // // // // //         {/* PAGE CONTENT */}
// // // // // // // // //         <main className="flex-1 overflow-y-auto p-6">
// // // // // // // // //           {children}
// // // // // // // // //         </main>

// // // // // // // // //       </div>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // import { Outlet } from "react-router-dom";
// // // // // // // // import TopNavbar from "./TopNavbar";
// // // // // // // // import ShivSenaSidebar from "./shivsidebar";

// // // // // // // // export default function AppLayout() {
// // // // // // // //   return (
// // // // // // // //     <div className="flex h-screen overflow-hidden">

// // // // // // // //       {/* FIXED SIDEBAR */}
// // // // // // // //       <div className="w-64 border-r bg-white">
// // // // // // // //         <ShivSenaSidebar />
// // // // // // // //       </div>

// // // // // // // //       {/* MAIN AREA */}
// // // // // // // //       <div className="flex flex-col flex-1">

// // // // // // // //         {/* FIXED NAVBAR */}
// // // // // // // //         <div className="h-16 bg-white border-b shadow-sm">
// // // // // // // //           <TopNavbar />
// // // // // // // //         </div>

// // // // // // // //         {/* PAGE CONTENT */}
// // // // // // // //         <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
// // // // // // // //           <Outlet />
// // // // // // // //         </main>

// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }


// // // // // // // // import { Outlet } from "react-router-dom";
// // // // // // // // import TopNavbar from "./TopNavbar";
// // // // // // // // import ShivSenaSidebar from "./shivsidebar";

// // // // // // // // export default function AppLayout() {
// // // // // // // //   return (
// // // // // // // //     <div className="flex h-screen overflow-hidden">

// // // // // // // //       {/* SIDEBAR */}
// // // // // // // //       <div className="w-64 min-w-[64px] border-r bg-white shrink-0">
// // // // // // // //         <ShivSenaSidebar />
// // // // // // // //       </div>

// // // // // // // //       {/* MAIN COLUMN */}
// // // // // // // //       <div className="flex flex-col flex-1">

// // // // // // // //         {/* NAVBAR */}
// // // // // // // //         <div className="h-16 bg-white border-b shadow-sm">
// // // // // // // //           <TopNavbar />
// // // // // // // //         </div>

// // // // // // // //         {/* MAIN CONTENT */}
// // // // // // // //         <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
// // // // // // // //           <Outlet />
// // // // // // // //         </main>

// // // // // // // //       </div>

// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // import { Outlet } from "react-router-dom";
// // // // // import { useState } from "react";
// // // // // import TopNavbar from "./TopNavbar";
// // // // // import ShivSenaSidebar from "./shivsidebar";

// // // // // export default function AppLayout() {
// // // // //   const [sidebarOpen, setSidebarOpen] = useState(false); // mobile toggle
// // // // //   const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // desktop collapse

// // // // //   return (
// // // // //     <div className="flex h-screen overflow-hidden">

// // // // //       {/* SIDEBAR */}
// // // // //       <div
// // // // //         className={`fixed inset-y-0 left-0 z-40 transform bg-white border-r shadow-lg
// // // // //           transition-transform duration-300 ease-in-out
// // // // //           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
// // // // //           ${sidebarCollapsed ? "w-16" : "w-64"} md:relative`}
// // // // //       >
// // // // //         <ShivSenaSidebar collapsed={sidebarCollapsed} />
// // // // //       </div>

// // // // //       {/* Overlay for mobile */}
// // // // //       {sidebarOpen && (
// // // // //         <div
// // // // //           className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
// // // // //           onClick={() => setSidebarOpen(false)}
// // // // //         />
// // // // //       )}

// // // // //       {/* MAIN COLUMN */}
// // // // //       <div className="flex flex-col flex-1 ml-0 md:ml-0 transition-all duration-300">

// // // // //         {/* NAVBAR */}
// // // // //         <div className="h-16 bg-white border-b shadow-sm">
// // // // //           <TopNavbar
// // // // //             onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
// // // // //           />
// // // // //         </div>

// // // // //         {/* MAIN CONTENT */}
// // // // //         <main className="flex-1 overflow-y-auto bg-gray-50 p-6 min-h-screen">
// // // // //           <Outlet />
// // // // //         </main>

// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }



// // // // import { Outlet } from "react-router-dom";
// // // // import { useState } from "react";
// // // // import TopNavbar from "./TopNavbar";
// // // // import ShivSenaSidebar from "./shivsidebar";

// // // // export default function AppLayout() {
// // // //   const [sidebarOpen, setSidebarOpen] = useState(false); // mobile toggle
// // // //   const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // desktop collapse

// // // //   return (
// // // //     <div className="flex h-screen overflow-hidden">

// // // //       {/* SIDEBAR */}
// // // //       <div
// // // //         className={`fixed inset-y-0 left-0 z-40 transform bg-white border-r shadow-lg
// // // //           transition-transform duration-300 ease-in-out
// // // //           ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
// // // //           md:translate-x-0
// // // //           ${sidebarCollapsed ? "w-16" : "w-64"} md:relative md:h-full`}
// // // //       >
// // // //         <ShivSenaSidebar collapsed={sidebarCollapsed} />
// // // //       </div>

// // // //       {/* Overlay for mobile */}
// // // //       {sidebarOpen && (
// // // //         <div
// // // //           className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
// // // //           onClick={() => setSidebarOpen(false)}
// // // //         />
// // // //       )}

// // // //       {/* MAIN COLUMN */}
// // // //       <div
// // // //         className={`flex flex-col flex-1 transition-all duration-300
// // // //           ${sidebarCollapsed ? "md:ml-16" : "md:ml-64"}`}
// // // //       >
// // // //         {/* NAVBAR */}
// // // //         <div className="h-16 bg-white border-b shadow-sm flex items-center px-4">
// // // //           <TopNavbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
// // // //         </div>

// // // //         {/* MAIN CONTENT */}
// // // //         <main className="flex-1 overflow-y-auto bg-gray-50 p-6 min-h-screen">
// // // //           <Outlet />
// // // //         </main>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // import type { ReactNode } from "react";
// // // import { useState } from "react";
// // // import TopNavbar from "./TopNavbar";
// // // import ShivSenaSidebar from "./shivsidebar";

// // // interface AppLayoutProps {
// // //   children: ReactNode;
// // // }

// // // export default function AppLayout({ children }: AppLayoutProps) {
// // //   const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
// // //   const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // For desktop collapse

// // //   return (
// // //     <div className="flex h-screen overflow-hidden">

// // //       {/* SIDEBAR */}
// // //       <div
// // //         className={`fixed inset-y-0 left-0 z-40 transform bg-white border-r shadow-lg
// // //           transition-all duration-300 ease-in-out
// // //           ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}
// // //           md:translate-x-0
// // //           ${sidebarCollapsed ? "w-16" : "w-64"} md:relative md:h-full`}
// // //       >
// // //         <ShivSenaSidebar collapsed={sidebarCollapsed} />
// // //       </div>

// // //       {/* Overlay for mobile */}
// // //       {mobileSidebarOpen && (
// // //         <div
// // //           className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
// // //           onClick={() => setMobileSidebarOpen(false)}
// // //         />
// // //       )}

// // //       {/* MAIN COLUMN */}
// // //       <div
// // //         className={`flex flex-col flex-1 transition-all duration-300
// // //           ${sidebarCollapsed ? "md:ml-16" : "md:ml-64"}`}
// // //       >
// // //         {/* NAVBAR */}
// // //         <div className="h-16 bg-white border-b shadow-sm flex items-center px-4">
// // //           <TopNavbar
// // //             onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          
// // //           />
// // //         </div>

// // //         {/* MAIN CONTENT */}
// // //         <main className="flex-1 overflow-y-auto bg-gray-50 p-6 transition-all duration-300">
// // //           {children}
// // //         </main>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import React, { useEffect, useRef, useState } from "react";
// // import { Outlet } from "react-router-dom";
// // import { ChevronsLeft, ChevronsRight, X } from "lucide-react";

// // // Replace these imports with your actual components / paths
// // import TopNavbar from "./TopNavbar";
// // import ShivSenaSidebar from "./shivsidebar";

// // type Props = {
// //   initialCollapsed?: boolean;
// //   children?: React.ReactNode;
// // };

// // export default function AppLayout({ initialCollapsed = false, children }: Props) {
// //   const [collapsed, setCollapsed] = useState<boolean>(initialCollapsed);
// //   const [mobileOpen, setMobileOpen] = useState<boolean>(false);
// //   const sidebarRef = useRef<HTMLDivElement | null>(null);

// //   // explicit widths used for layout — tune if you want slightly different sizes
// //   const EXPANDED_W = 256; // px (w-64)
// //   const COLLAPSED_W = 80; // px (w-20)
// //   const MOBILE_W = 288; // px for mobile drawer

// //   // Close mobile sidebar on outside click
// //   useEffect(() => {
// //     function onClick(e: MouseEvent) {
// //       if (!mobileOpen) return;
// //       if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
// //         setMobileOpen(false);
// //       }
// //     }
// //     document.addEventListener("mousedown", onClick);
// //     return () => document.removeEventListener("mousedown", onClick);
// //   }, [mobileOpen]);

// //   // Close mobile sidebar on Escape
// //   useEffect(() => {
// //     function onKey(e: KeyboardEvent) {
// //       if (e.key === "Escape") setMobileOpen(false);
// //     }
// //     document.addEventListener("keydown", onKey);
// //     return () => document.removeEventListener("keydown", onKey);
// //   }, []);

// //   // Called by TopNavbar hamburger
// //   const handleToggleSidebar = () => {
// //     const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
// //     if (isMobile) setMobileOpen((s) => !s);
// //     else setCollapsed((s) => !s);
// //   };

// //   const toggleCollapse = () => setCollapsed((s) => !s);

// //   // compute the sidebar width depending on state
// //   const sidebarWidth = mobileOpen ? MOBILE_W : collapsed ? COLLAPSED_W : EXPANDED_W;

// //   return (
// //     // apply CSS variable --sidebar-w for consistent layout
// //     <div
// //       className="min-h-screen bg-gray-50"
// //       style={
// //         {
// //           // Keep top nav fixed height consistent with your TopNavbar (h-16 -> 64px)
// //           // and set the CSS variable so main uses the exact same width.
// //           ["--sidebar-w" as any]: `${sidebarWidth}px`,
// //         } as React.CSSProperties
// //       }
// //     >
// //       <TopNavbar onToggleSidebar={handleToggleSidebar} />

// //       <div className="pt-16 flex">
// //         {/* Desktop sidebar */}
// //         <aside
// //           className={`hidden md:flex flex-col transition-all duration-300 ease-in-out
// //             bg-white border-r shadow-lg overflow-hidden`}
// //           style={{ width: collapsed ? `${COLLAPSED_W}px` : `${EXPANDED_W}px` }}
// //           aria-hidden={mobileOpen ? true : false}
// //         >
// //           <div className="flex-1 h-screen sticky top-16" ref={sidebarRef}>
// //             <ShivSenaSidebar collapsed={collapsed} />
// //           </div>

// //           <div className="flex items-center justify-center p-2 border-t">
// //             <button
// //               onClick={toggleCollapse}
// //               aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
// //               className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-gray-100 transition"
// //             >
// //               {collapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
// //               {!collapsed && <span className="text-sm">Collapse</span>}
// //             </button>
// //           </div>
// //         </aside>

// //         {/* Mobile drawer */}
// //         {mobileOpen && (
// //           <>
// //             <div
// //               className="fixed inset-0 z-40 bg-black/40 md:hidden"
// //               onClick={() => setMobileOpen(false)}
// //               aria-hidden
// //             />
// //             <aside
// //               className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl md:hidden transform transition-transform"
// //               role="dialog"
// //               aria-modal="true"
// //               style={{ width: MOBILE_W }}
// //             >
// //               <div className="flex items-center justify-between px-4 h-16 border-b">
// //                 <div className="font-bold">SS Portal</div>
// //                 <button
// //                   className="p-2 rounded hover:bg-gray-100"
// //                   onClick={() => setMobileOpen(false)}
// //                   aria-label="Close sidebar"
// //                 >
// //                   <X size={20} />
// //                 </button>
// //               </div>

// //               <div className="h-[calc(100vh-4rem)] overflow-auto">
// //                 <ShivSenaSidebar collapsed={false} />
// //               </div>
// //             </aside>
// //           </>
// //         )}

// //         {/* Main content
// //             We use padding-left: var(--sidebar-w) on md+ screens to keep main aligned exactly
// //             with the actual sidebar width. On small screens (mobile), the main will be full width.
// //          */}
// //         <main
// //           className="flex-1 min-h-screen transition-all duration-300 p-6"
// //           // on md and up, add a left padding equal to the sidebar width variable
// //           style={{
// //             paddingLeft: `calc(var(--sidebar-w) + 1rem)`, // small extra gap (1rem) between sidebar and main card
// //           }}
// //           aria-live="polite"
// //         >
// //           <div className="max-w-[1400px] mx-auto">
// //             <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-sm min-h-[60vh]">
// //               {children ?? <Outlet />}
// //             </div>
// //           </div>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// // import React from "react";
// // import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
// // import ShivSenaSidebar from "./shivsidebar";
// // import TopNavbar from "./TopNavbar";
// // import { Outlet } from "react-router-dom";

// // export default function AppLayout() {
// //   return (
// //     <SidebarProvider>
// //       {/* Top Navigation */}
// //       <TopNavbar />

// //       {/* Sidebar + Main layout */}
// //       <div className="flex">
// //         {/* Left Sidebar */}
// //         <ShivSenaSidebar />

// //         {/* Main Content Wrapper */}
// //         <SidebarInset className="flex-1 min-h-screen bg-gray-50 p-6 mt-16">
// //           <div className="max-w-[1400px] mx-auto">
// //             <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 min-h-[70vh]">
// //               <Outlet />
// //             </div>
// //           </div>
// //         </SidebarInset>
// //       </div>
// //     </SidebarProvider>
// //   );
// // }

// import React from "react";
// import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
// import ShivSenaSidebar from "./shivsidebar";
// import TopNavbar from "./TopNavbar";
// import { Outlet } from "react-router-dom";

// type AppLayoutProps = React.PropsWithChildren<{}>;

// export default function AppLayout({ children }: AppLayoutProps) {
//   return (
//     <SidebarProvider>
//       {/* Top Navigation */}
//       <TopNavbar />

//       {/* Sidebar + Main layout */}
//       <div className="flex min-h-screen">
//         {/* Left Sidebar */}
//         <ShivSenaSidebar />

//         {/* Main Content Wrapper */}
//         <SidebarInset className="flex-1 bg-gray-50 p-6 mt-16">
//           <div className="max-w-[1400px] mx-auto">
//             <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 min-h-[70vh] overflow-visible">
//               {/* Render children if passed, otherwise fallback to Outlet */}
//               {children ?? <Outlet />}
//             </div>
//           </div>
//         </SidebarInset>
//       </div>
//     </SidebarProvider>
//   );
// }

// import React from "react";
// import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
// import ShivSenaSidebar from "./shivsidebar";
// import TopNavbar from "./TopNavbar";
// import { Outlet } from "react-router-dom";

// type AppLayoutProps = React.PropsWithChildren<{}>;

// export default function AppLayout({ children }: AppLayoutProps) {
//   return (
//     <SidebarProvider>
//       {/* Top Navigation */}
//       <TopNavbar />

//       {/* Sidebar + Main layout */}
//       <div className="flex h-screen overflow-hidden">
//         {/* Left Sidebar */}
//         <ShivSenaSidebar />

//         {/* Main Content Wrapper */}
//         <SidebarInset className="flex-1 bg-gray-50 p-6 mt-16 overflow-hidden">
//           <div className="max-w-[1400px] mx-auto">
//             <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 min-h-[70vh] overflow-hidden">
//               {/* Render children if passed, otherwise fallback to Outlet */}
//               {children ?? <Outlet />}
//             </div>
//           </div>
//         </SidebarInset>
//       </div>
//     </SidebarProvider>
//   );
// }
// import React, { useState } from "react";
// import TopNavbar from "./TopNavbar";
// import ShivSenaSidebar from "./shivsidebar";

// export default function AppLayout({ children }: { children: React.ReactNode }) {
//   const [sidebarHidden, setSidebarHidden] = useState(false); // hide/show sidebar entirely (for mobile)
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // collapsed state

//   const toggleSidebarVisible = () => setSidebarHidden((s) => !s);
//   const toggleSidebarCollapsed = (next?: boolean) =>
//     setSidebarCollapsed((prev) => (typeof next === "boolean" ? next : !prev));

//   return (
//     <div className="min-h-screen">
//       <TopNavbar
//         sidebarHidden={sidebarHidden}
//         onToggleSidebar={() => toggleSidebarVisible()}
//       />

//       <div className="pt-16 flex">
//         <ShivSenaSidebar
//           hidden={sidebarHidden}
//           collapsed={sidebarCollapsed}
//           onCollapseToggle={(next) => toggleSidebarCollapsed(next)}
//         />

//         <main className="flex-1">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }


// import React, { useState } from "react";
// import TopNavbar from "./TopNavbar";
// import ShivSenaSidebar from "./shivsidebar";

// export default function AppLayout({ children }: { children: React.ReactNode }) {
//   const [sidebarHidden, setSidebarHidden] = useState(false); // hide/show sidebar entirely (for mobile)
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false); // collapsed state

//   const toggleSidebarVisible = () => setSidebarHidden((s) => !s);
//   const toggleSidebarCollapsed = (next?: boolean) =>
//     setSidebarCollapsed((prev) => (typeof next === "boolean" ? next : !prev));

//   return (
//     <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
//       {/* Navbar */}
//       <TopNavbar
//         sidebarHidden={sidebarHidden}
//         onToggleSidebar={toggleSidebarVisible}
//       />

//       {/* Sidebar + Main Content */}
//       <div className="flex pt-16 flex-1">
//         <ShivSenaSidebar
//           hidden={sidebarHidden}
//           collapsed={sidebarCollapsed}
//           onCollapseToggle={toggleSidebarCollapsed}
//         />

//         <main className="flex-1 p-4">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }


// src/components/layout/AppLayout.tsx
// import React, { useState } from "react";
// import { Outlet } from "react-router-dom";
// import TopNavbar from "./TopNavbar";
// import ShivSenaSidebar from "./shivsidebar";

// export default function AppLayout() {
//   const [sidebarHidden, setSidebarHidden] = useState(false);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

//   const toggleSidebarVisible = () => setSidebarHidden((s) => !s);
//   const toggleSidebarCollapsed = (next) =>
//     setSidebarCollapsed(typeof next === "boolean" ? next : !sidebarCollapsed);

//   return (
//     <div className="h-screen w-screen overflow-hidden bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
//       {/* FIXED NAVBAR */}
//       <TopNavbar
//         sidebarHidden={sidebarHidden}
//         onToggleSidebar={toggleSidebarVisible}
//       />

//       {/* CONTENT AREA */}
//       <div className="flex h-full pt-16">
//         {/* FIXED SIDEBAR */}
//         <ShivSenaSidebar
//           hidden={sidebarHidden}
//           collapsed={sidebarCollapsed}
//           onCollapseToggle={toggleSidebarCollapsed}
//         />

//         {/* MAIN CONTENT — FULL SCREEN, NO SCROLL */}
//         <main className="flex-1 overflow-hidden p-4">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import TopNavbar from "./TopNavbar";
import ShivSenaSidebar from "./shivsidebar";

export default function AppLayout() {
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebarVisible = () => setSidebarHidden((s) => !s);

  // Fix: Type 'next' as boolean | undefined
  const toggleSidebarCollapsed = (next?: boolean) =>
    setSidebarCollapsed(typeof next === "boolean" ? next : !sidebarCollapsed);

  return (
    <div className="h-screen w-screen overflow-hidden bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* FIXED NAVBAR */}
      <TopNavbar
        sidebarHidden={sidebarHidden}
        onToggleSidebar={toggleSidebarVisible}
      />

      {/* CONTENT AREA */}
      <div className="flex h-full pt-16">
        {/* FIXED SIDEBAR */}
        <ShivSenaSidebar
          hidden={sidebarHidden}
          collapsed={sidebarCollapsed}
          onCollapseToggle={toggleSidebarCollapsed}
        />

        {/* MAIN CONTENT — FULL SCREEN, NO SCROLL */}
        <main className="flex-1 overflow-hidden p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
