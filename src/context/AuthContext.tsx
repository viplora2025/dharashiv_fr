
// "use client";

// import { createContext, useContext, useEffect, useRef, useState } from "react";
// import api from "@/api/axios";
// import { jwtDecode } from "jwt-decode"; // ✅ fixed for Vite

// /* ================= TYPES ================= */
// type DecodedToken = { exp: number };

// type AuthContextType = {
//   token: string | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
//   refreshSession: () => Promise<void>;
// };

// /* ================= CONTEXT ================= */
// const AuthContext = createContext<AuthContextType | null>(null);

// /* ================= PROVIDER ================= */
// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [token, setToken] = useState<string | null>(null);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [showExpiryPopup, setShowExpiryPopup] = useState(false);

//   const refreshLock = useRef(false);
//   const popupTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   /* ================= INIT ================= */
//   useEffect(() => {
//     const savedToken = localStorage.getItem("token");
//     if (savedToken) {
//       setToken(savedToken);
//       setIsAuthenticated(true);
//       api.defaults.headers.common.Authorization = `Bearer ${savedToken}`;
//     }
//   }, []);

//   /* ================= POPUP 5 MIN BEFORE EXPIRY ================= */
//   useEffect(() => {
//     if (!token) return;
//     if (popupTimeoutRef.current) clearTimeout(popupTimeoutRef.current);

//     try {
//       const decoded = jwtDecode<DecodedToken>(token);
//       const expiryMs = decoded.exp * 1000;
//       const now = Date.now();
//       const timeLeft = expiryMs - now;

//       if (timeLeft <= 0) {
//         logout(); // token already expired
//         return;
//       }

//       // Show popup 5 minutes before expiry
//       const warnAt = Math.max(timeLeft - 5 * 60 * 1000, 5000);

//       popupTimeoutRef.current = setTimeout(() => {
//         setShowExpiryPopup(true);
//       }, warnAt);
//     } catch {
//       console.warn("Invalid token");
//       logout();
//     }
//   }, [token]);

//   /* ================= REFRESH SESSION ================= */
//   const refreshSession = async () => {
//     if (refreshLock.current) return;

//     const refreshToken = localStorage.getItem("refreshToken");
//     if (!refreshToken) {
//       logout();
//       return;
//     }

//     try {
//       refreshLock.current = true;

//       const res = await api.post("/auth/refresh-token", { refreshToken });
//       const newToken = res.data.accessToken;
//       if (!newToken) throw new Error("No access token");

//       // ✅ save token
//       localStorage.setItem("token", newToken);
//       setToken(newToken);
//       setIsAuthenticated(true);

//       // ✅ set auth header
//       api.defaults.headers.common.Authorization = `Bearer ${newToken}`;

//       // ✅ close popup
//       setShowExpiryPopup(false);

//       // ✅ clear old popup timer
//       if (popupTimeoutRef.current) {
//         clearTimeout(popupTimeoutRef.current);
//         popupTimeoutRef.current = null;
//       }

//       console.log("✅ Session refreshed, staying on dashboard");
//     } catch (err) {
//       console.error("❌ Refresh failed", err);
//       logout();
//     } finally {
//       refreshLock.current = false;
//     }
//   };


//   /* ================= LOGIN ================= */
//   const login = async (email: string, password: string) => {
//     try {
//       const res = await api.post("/admins/login", { email, password });
//       const { accessToken, refreshToken } = res.data;

//       if (!accessToken || !refreshToken) return false;

//       localStorage.setItem("token", accessToken);
//       localStorage.setItem("refreshToken", refreshToken);

//       setToken(accessToken);
//       setIsAuthenticated(true);
//       api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

//       return true;
//     } catch {
//       return false;
//     }
//   };

//   /* ================= LOGOUT ================= */
//   const logout = () => {
//     localStorage.clear();
//     setToken(null);
//     setIsAuthenticated(false);
//     setShowExpiryPopup(false);
//     delete api.defaults.headers.common.Authorization;
//     window.location.replace("/login");
//   };

//   return (
//     <AuthContext.Provider value={{ token, isAuthenticated, login, logout, refreshSession }}>
//       {children}

//       {/* ================= EXPIRY POPUP ================= */}
//       {showExpiryPopup && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 rounded-lg w-[320px]">
//             <h3 className="font-semibold text-lg mb-2">Session Expiring Soon</h3>
//             <p className="text-sm mb-4">Your login session is about to expire. Continue session?</p>

//             <div className="flex justify-end gap-2">
//               <button onClick={logout} className="px-3 py-2 border rounded">
//                 Close
//               </button>
//               <button onClick={refreshSession} className="px-3 py-2 bg-blue-600 text-white rounded">
//                 Continue Session
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </AuthContext.Provider>
//   );
// }

// /* ================= HOOK ================= */
// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
//   return ctx;
// }
"use client";

import { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import api from "@/api/axios";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom"; // Use this instead of next/navigation

type DecodedToken = { exp: number };

type AuthContextType = {
  token: string | null;
  isAuthenticated: boolean;
  isInitialized: boolean; // Add to type definition
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => void;
  refreshSession: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  /* ================= STATE ================= */
  const navigate = useNavigate(); // Standard React Router hook
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false); // New flag
  const [showExpiryPopup, setShowExpiryPopup] = useState(false);

  const refreshLock = useRef(false);
  const popupTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 1. Initialize Sync
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      api.defaults.headers.common.Authorization = `Bearer ${savedToken}`;
      setToken(savedToken);
      setIsAuthenticated(true);
    }
    setIsInitialized(true); // Initialization complete
  }, []);

  /* ================= LOGOUT ================= */
  const logout = useCallback(() => {
    if (popupTimeoutRef.current) clearTimeout(popupTimeoutRef.current);

    // Clear ALL browser storage to prevent state persistence
    localStorage.clear();
    sessionStorage.clear();

    setToken(null);
    setIsAuthenticated(false);
    setShowExpiryPopup(false);
    delete api.defaults.headers.common.Authorization;

    // Use navigate for a smooth SPA transition without hard reload
    navigate("/login");
  }, [navigate]);

  /* ================= LOGIN ================= */
  const login = async (email: string, password: string) => {
    try {
      const res = await api.post("/admins/login", { email, password });
      const { accessToken, refreshToken, role, name, id } = res.data;

      localStorage.setItem("token", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("role", role);

      // Normalize and store admin object
      const adminData = {
        _id: id,
        name: name,
        email: email,
        role: role,
      };
      localStorage.setItem("admin", JSON.stringify(adminData));

      api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      setToken(accessToken);
      setIsAuthenticated(true);

      // Return role so the caller can decide navigation
      return role;
    } catch (err) {
      console.error("Login failed", err);
      return null;
    }
  };

  /* ================= REFRESH LOGIC ================= */
  const refreshSession = async () => {
    if (refreshLock.current) return;
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) return logout();

    try {
      refreshLock.current = true;
      const res = await api.post("/auth/refresh-token", { refreshToken });
      const newToken = res.data.accessToken;

      localStorage.setItem("token", newToken);
      api.defaults.headers.common.Authorization = `Bearer ${newToken}`;
      setToken(newToken);
      setShowExpiryPopup(false);
    } catch (err) {
      logout();
    } finally {
      refreshLock.current = false;
    }
  };

  /* ================= EXPIRY CHECK ================= */
  useEffect(() => {
    if (!token) return;

    try {
      const decoded = jwtDecode<DecodedToken>(token);
      const timeLeft = (decoded.exp * 1000) - Date.now();

      if (timeLeft <= 0) {
        logout();
        return;
      }

      if (popupTimeoutRef.current) clearTimeout(popupTimeoutRef.current);

      const warnAt = Math.max(timeLeft - 5 * 60 * 1000, 5000);
      popupTimeoutRef.current = setTimeout(() => {
        setShowExpiryPopup(true);
      }, warnAt);

    } catch (error) {
      logout();
    }

    return () => {
      if (popupTimeoutRef.current) clearTimeout(popupTimeoutRef.current);
    };
  }, [token, logout]);

  return (
    <AuthContext.Provider value={{ token, isAuthenticated, isInitialized, login, logout, refreshSession }}>
      {children}
      {showExpiryPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] backdrop-blur-sm">
          <div className="bg-white p-8 rounded-xl shadow-2xl">
            <h3 className="font-bold text-xl">Session Expiring</h3>
            <p className="py-4">Would you like to stay logged in?</p>
            <div className="flex justify-end gap-3">
              <button onClick={logout} className="px-4 py-2 border rounded-lg">Logout</button>
              <button onClick={refreshSession} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Stay Logged In</button>
            </div>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};