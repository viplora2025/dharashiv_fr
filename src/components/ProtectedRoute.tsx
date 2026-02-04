
"use client";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isInitialized } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isInitialized && !isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isInitialized, isAuthenticated, navigate]);

  if (!isInitialized) return <div className="p-10 text-center">Loading...</div>; // Or a better spinner

  if (!isAuthenticated) return null;

  return <>{children}</>;
}
