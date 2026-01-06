// // "use client";

// // import React, { useEffect, useState } from "react";
// // import type { ReactNode } from "react";
// // import { useAuth } from "@/context/AuthContext";

// // type Props = { children: ReactNode };

// // export default function ProtectedRoute({ children }: Props) {
// //   const { isAuthenticated } = useAuth();
// //   const [showPrompt, setShowPrompt] = useState(false);

// //   useEffect(() => {
// //     if (!isAuthenticated) {
// //       setShowPrompt(true);
// //     } else {
// //       setShowPrompt(false);
// //     }
// //   }, [isAuthenticated]);

// //   if (!isAuthenticated) {
// //     return showPrompt ? (
// //       <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
// //         <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl max-w-sm text-center">
// //           <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">
// //             Please Login First
// //           </h2>
// //           <button
// //             className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-all"
// //             onClick={() => (window.location.href = "/")}
// //           >
// //             Go to Login
// //           </button>
// //         </div>
// //       </div>
// //     ) : null;
// //   }

// //   return <>{children}</>;
// // }

// "use client";

// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "@/context/AuthContext";
// import type { ReactNode } from "react";

// type Props = { children: ReactNode };

// export default function ProtectedRoute({ children }: Props) {
//   const { isAuthenticated } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!isAuthenticated) {
//       navigate("/", { replace: true }); // prevents back navigation
//     }
//   // }, [isAuthenticated, navigate]);

//   if (!isAuthenticated) return null;

//   return <>{children}</>;
// }

"use client";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  return <>{children}</>;
}
