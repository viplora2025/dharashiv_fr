// // src/components/ui/PrivateRoute.tsx
// import React from "react";
// import { Navigate } from "react-router-dom";
// import { useAuth } from "./AuthContext";

// interface PrivateRouteProps {
//   component: React.ComponentType;
//   allowedRoles?: string[];
// }

// const PrivateRoute: React.FC<PrivateRouteProps> = ({ component: Component, allowedRoles }) => {
//   const { isAuthenticated, user } = useAuth();

//   if (!isAuthenticated) return <Navigate to="/login" replace />;

//   if (allowedRoles && !user?.role) return <Navigate to="/login" replace />;

//   if (allowedRoles && !allowedRoles.includes(user!.role)) {
//     return <Navigate to="/login" replace />;
//   }

//   return <Component />;
// };

// export default PrivateRoute;

// src/components/ui/PrivateRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

interface PrivateRouteProps {
  component: React.ComponentType;
  allowedRoles?: string[];
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ component: Component, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return <div className="text-center mt-20 text-xl">Loading...</div>;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (allowedRoles && !user?.role) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user!.role)) return <Navigate to="/login" replace />;

  return <Component />;
};

export default PrivateRoute;

