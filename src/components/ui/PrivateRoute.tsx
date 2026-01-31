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
import { useAuth } from "@/context/AuthContext";

interface PrivateRouteProps {
  component: React.ComponentType;
  allowedRoles?: string[];
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ component: Component, allowedRoles }) => {
  const { isAuthenticated } = useAuth();
  const [user, setUser] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const stored = localStorage.getItem("admin");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch { /* ignore */ }
    }
    setLoading(false);
  }, []);

  if (loading) return <div className="text-center mt-20 text-xl">Loading...</div>;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (allowedRoles && !user?.role) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user!.role)) return <Navigate to="/login" replace />;

  return <Component />;
};

export default PrivateRoute;

