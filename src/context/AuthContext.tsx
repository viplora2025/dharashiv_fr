
// "use client";

// import { createContext, useContext, useEffect, useState } from "react";
// import api from "@/api/axios";
// import { jwtDecode } from "jwt-decode";

// type DecodedToken = {
//   exp: number;
// };

// export type AuthContextType = {
//   token: string | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
//   getToken: () => string | null;
//   refreshSession: () => Promise<void>;
// };

// export const AuthContext = createContext<AuthContextType | null>(null);

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [token, setToken] = useState<string | null>(null);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [showExpiryPopup, setShowExpiryPopup] = useState(false);

//   // ========== LOAD TOKEN ON APP START + CHECK EXPIRY ==========
//   useEffect(() => {
//     const savedToken = localStorage.getItem("token");

//     if (!savedToken) return;

//     try {
//       const decoded = jwtDecode<DecodedToken>(savedToken);

//       // If token already expired → try refresh instead of using it
//       if (decoded.exp * 1000 < Date.now()) {
//         refreshSession();
//       } else {
//         setToken(savedToken);
//         setIsAuthenticated(true);
//       }
//     } catch {
//       localStorage.clear();
//     }
//   }, []);

//   // ========== UPDATE AXIOS HEADER WHEN TOKEN CHANGES ==========
//   useEffect(() => {
//     setIsAuthenticated(!!token);

//     if (token) {
//       api.defaults.headers.common.Authorization = `Bearer ${token}`;
//     } else {
//       delete api.defaults.headers.common.Authorization;
//     }
//   }, [token]);

//   // ========== AXIOS INTERCEPTOR (AUTO REFRESH + RETRY) ==========
//   useEffect(() => {
//     const interceptor = api.interceptors.response.use(
//       (res) => res,
//       async (error) => {
//         const originalRequest = error.config;

//         if (error.response?.status === 401 && !originalRequest._retry) {
//           originalRequest._retry = true;

//           const refreshToken = localStorage.getItem("refreshToken");
//           if (!refreshToken) {
//             logout();
//             return Promise.reject(error);
//           }

//           try {
//             const res = await api.post("/admins/refresh-token", {
//               refreshToken, // change to "token" if your backend expects that
//             });

//             const newToken =
//               res.data.token ||
//               res.data.accessToken ||
//               res.data.jwt;

//             if (!newToken) throw new Error("No new token received");

//             localStorage.setItem("token", newToken);
//             setToken(newToken);

//             // update axios header
//             api.defaults.headers.common.Authorization = `Bearer ${newToken}`;

//             // retry original failed request
//             originalRequest.headers = {
//               ...originalRequest.headers,
//               Authorization: `Bearer ${newToken}`,
//             };

//             return api(originalRequest);
//           } catch {
//             logout();
//             return Promise.reject(error);
//           }
//         }

//         return Promise.reject(error);
//       }
//     );

//     return () => api.interceptors.response.eject(interceptor);
//   }, []);

//   // ========== SHOW POPUP 1 MIN BEFORE EXPIRY ==========
//   useEffect(() => {
//     if (!token) return;

//     try {
//       const decoded = jwtDecode<DecodedToken>(token);
//       if (!decoded?.exp) return;

//       const expiryMs = decoded.exp * 1000;
//       const now = Date.now();
//       const timeLeft = expiryMs - now;

//       if (timeLeft > 0) {
//         const warnAt = Math.max(timeLeft - 60000, 5000); // at least 5s
//         const timeout = setTimeout(() => setShowExpiryPopup(true), warnAt);
//         return () => clearTimeout(timeout);
//       }
//     } catch {
//       console.warn("Invalid token");
//     }
//   }, [token]);

//   // ========== REFRESH SESSION (WHEN USER CLICKS "CONTINUE") ==========
//   const refreshSession = async () => {
//     const refreshToken = localStorage.getItem("refreshToken");
//     if (!refreshToken) {
//       logout();
//       return;
//     }

//     try {
//       const res = await api.post("/api/auth/refresh-token", {
//         refreshToken, // change to "token" if needed
//       });

//       const newToken =
//         res.data.token ||
//         res.data.accessToken ||
//         res.data.jwt;

//       if (!newToken) throw new Error("No new token");

//       localStorage.setItem("token", newToken);
//       setToken(newToken);
//       api.defaults.headers.common.Authorization = `Bearer ${newToken}`;

//       if (res.data.admin) {
//         localStorage.setItem("admin", JSON.stringify(res.data.admin));
//       }

//       setShowExpiryPopup(false);
//     } catch {
//       logout();
//     }
//   };

//   // ========== LOGIN ==========
//   const login = async (email: string, password: string) => {
//     try {
//       const res = await api.post("/admins/login", { email, password });

//       const accessToken =
//         res.data.token || res.data.accessToken;

//       const refreshToken = res.data.refreshToken;

//       if (!accessToken || !refreshToken) return false;

//       localStorage.setItem("token", accessToken);
//       localStorage.setItem("refreshToken", refreshToken);
//       localStorage.setItem("admin", JSON.stringify(res.data.admin));

//       setToken(accessToken);
//       setIsAuthenticated(true);

//       return true;
//     } catch {
//       return false;
//     }
//   };

//   // ========== LOGOUT ==========
//   const logout = () => {
//     localStorage.clear();
//     setToken(null);
//     setIsAuthenticated(false);
//     delete api.defaults.headers.common.Authorization;
//     window.location.replace("/login");
//   };

//   const value: AuthContextType = {
//     token,
//     isAuthenticated,
//     login,
//     logout,
//     getToken: () => token,
//     refreshSession,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}

//       {showExpiryPopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
//           <div className="bg-white rounded-xl p-6 shadow-xl w-[340px]">
//             <h3 className="text-lg font-semibold mb-2">
//               Session Expiring Soon
//             </h3>
//             <p className="text-sm mb-4">
//               Your login session is about to expire. Continue session?
//             </p>

//             <div className="flex justify-end gap-2">
//               <button
//                 className="px-3 py-2 rounded-lg border"
//                 onClick={logout}
//               >
//                 Logout
//               </button>

//               <button
//                 className="px-3 py-2 rounded-lg bg-blue-600 text-white"
//                 onClick={refreshSession}
//               >
//                 Continue Session
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
//   return ctx;
// }


"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import api from "@/api/axios";
import { jwtDecode } from "jwt-decode"; // ✅ fixed for Vite

/* ================= TYPES ================= */
type DecodedToken = { exp: number };

type AuthContextType = {
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  refreshSession: () => Promise<void>;
};

/* ================= CONTEXT ================= */
const AuthContext = createContext<AuthContextType | null>(null);

/* ================= PROVIDER ================= */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showExpiryPopup, setShowExpiryPopup] = useState(false);

  const refreshLock = useRef(false);
  const popupTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  /* ================= INIT ================= */
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      setIsAuthenticated(true);
      api.defaults.headers.common.Authorization = `Bearer ${savedToken}`;
    }
  }, []);

  /* ================= POPUP 5 MIN BEFORE EXPIRY ================= */
  useEffect(() => {
    if (!token) return;
    if (popupTimeoutRef.current) clearTimeout(popupTimeoutRef.current);

    try {
      const decoded = jwtDecode<DecodedToken>(token);
      const expiryMs = decoded.exp * 1000;
      const now = Date.now();
      const timeLeft = expiryMs - now;

      if (timeLeft <= 0) {
        logout(); // token already expired
        return;
      }

      // Show popup 5 minutes before expiry
      const warnAt = Math.max(timeLeft - 5 * 60 * 1000, 5000);

      popupTimeoutRef.current = setTimeout(() => {
        setShowExpiryPopup(true);
      }, warnAt);
    } catch {
      console.warn("Invalid token");
      logout();
    }
  }, [token]);

  /* ================= REFRESH SESSION ================= */
 const refreshSession = async () => {
  if (refreshLock.current) return;

  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) {
    logout();
    return;
  }

  try {
    refreshLock.current = true;

    const res = await api.post("/auth/refresh-token", { refreshToken });
    const newToken = res.data.accessToken;
    if (!newToken) throw new Error("No access token");

    // ✅ save token
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setIsAuthenticated(true);

    // ✅ set auth header
    api.defaults.headers.common.Authorization = `Bearer ${newToken}`;

    // ✅ close popup
    setShowExpiryPopup(false);

    // ✅ clear old popup timer
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current);
      popupTimeoutRef.current = null;
    }

    console.log("✅ Session refreshed, staying on dashboard");
  } catch (err) {
    console.error("❌ Refresh failed", err);
    logout();
  } finally {
    refreshLock.current = false;
  }
};


  /* ================= LOGIN ================= */
  const login = async (email: string, password: string) => {
    try {
      const res = await api.post("/admins/login", { email, password });
      const { accessToken, refreshToken } = res.data;

      if (!accessToken || !refreshToken) return false;

      localStorage.setItem("token", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      setToken(accessToken);
      setIsAuthenticated(true);
      api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;

      return true;
    } catch {
      return false;
    }
  };

  /* ================= LOGOUT ================= */
  const logout = () => {
    localStorage.clear();
    setToken(null);
    setIsAuthenticated(false);
    setShowExpiryPopup(false);
    delete api.defaults.headers.common.Authorization;
    window.location.replace("/login");
  };

  return (
    <AuthContext.Provider value={{ token, isAuthenticated, login, logout, refreshSession }}>
      {children}

      {/* ================= EXPIRY POPUP ================= */}
      {showExpiryPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-[320px]">
            <h3 className="font-semibold text-lg mb-2">Session Expiring Soon</h3>
            <p className="text-sm mb-4">Your login session is about to expire. Continue session?</p>

            <div className="flex justify-end gap-2">
              <button onClick={logout} className="px-3 py-2 border rounded">
                Close
              </button>
              <button onClick={refreshSession} className="px-3 py-2 bg-blue-600 text-white rounded">
                Continue Session
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}

/* ================= HOOK ================= */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
