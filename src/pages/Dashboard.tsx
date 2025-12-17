// import React from "react";
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

// export default function AdminDashboard() {
//   const counts = {
//     members: 10234,
//     events: 12,
//     volunteers: 524,
//   };

//   return (
//     <div className="p-6 w-full">
//       <h1 className="text-2xl font-semibold mb-6">Welcome — शिवसेना Portal</h1>

//       {/* Grid of cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         {/* Total Members */}
//         <Card variant="softBlue">
//           <CardHeader>
//             <CardTitle>Total Members</CardTitle>
//             <CardDescription>All active members count</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{counts.members}</div>
//           </CardContent>
//         </Card>

//         {/* Upcoming Events */}
//         <Card variant="softGreen">
//           <CardHeader>
//             <CardTitle>Upcoming Events</CardTitle>
//             <CardDescription>Scheduled events</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{counts.events}</div>
//           </CardContent>
//         </Card>

//         {/* Active Volunteers */}
//         <Card variant="softYellow">
//           <CardHeader>
//             <CardTitle>Active Volunteers</CardTitle>
//             <CardDescription>Volunteers participating</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold">{counts.volunteers}</div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import ShivSenaSidebar from "@/components/layout/shivsidebar";
// import TopNavbar from "@/components/layout/TopNavbar";
// import AdminDashboard from "@/pages/AdminDashboard";

// export default function Dashboard() {
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

//   return (
//     <div className="flex h-screen"> {/* full viewport height */}
//       {/* Sidebar */}
//       <ShivSenaSidebar collapsed={sidebarCollapsed} />

//       {/* Main content area */}
//       <div className="flex-1 flex flex-col">
//         {/* Navbar */}
//         <TopNavbar onToggleSidebar={toggleSidebar} />

//         {/* Scrollable page content */}
//         <div className="flex-1 overflow-auto bg-gray-50 p-6">
//           <AdminDashboard />
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import ShivSenaSidebar from "@/components/layout/shivsidebar";
import TopNavbar from "@/components/layout/TopNavbar";
import AdminDashboard from "@/pages/AdminDashboard";

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <ShivSenaSidebar collapsed={sidebarCollapsed} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <TopNavbar onToggleSidebar={toggleSidebar} />

        {/* Scrollable content */}
        {/* {/* <div className="flex-1 overflow-auto bg-gray-50 p-6 transition-all duration-300"> */}
          <AdminDashboard />
        {/* </div> */} 
      </div>
    </div>
  );
}
