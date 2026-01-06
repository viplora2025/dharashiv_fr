// // // // // // src/context/AuthContext.tsx
// // // // // "use client";

// // // // // import React, { createContext, useContext, useEffect, useState } from "react";
// // // // // import api from "@/api/axios";
// // // // // import type { AxiosRequestConfig, AxiosError } from "axios";

// // // // // type AuthContextType = {
// // // // //   accessToken: string | null;
// // // // //   isAuthenticated: boolean;
// // // // //   login: (phone: string, password: string) => Promise<boolean>;
// // // // //   logout: () => void;
// // // // //   getAccessToken: () => string | null;
// // // // // };

// // // // // const AuthContext = createContext<AuthContextType | null>(null);

// // // // // let isRefreshing = false;
// // // // // let failedQueue: Array<{ resolve: (val?: any) => void; reject: (err?: any) => void; }> = [];

// // // // // const processQueue = (error: any, token: string | null = null) => {
// // // // //   failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token)));
// // // // //   failedQueue = [];
// // // // // };

// // // // // export function AuthProvider({ children }: { children: React.ReactNode }) {
// // // // //   const [accessToken, setAccessToken] = useState<string | null>(() => {
// // // // //     try {
// // // // //       if (typeof window === "undefined") return null;
// // // // //       return localStorage.getItem("accessToken");
// // // // //     } catch {
// // // // //       return null;
// // // // //     }
// // // // //   });

// // // // //   const getRefreshToken = () => {
// // // // //     try {
// // // // //       if (typeof window === "undefined") return null;
// // // // //       return localStorage.getItem("refreshToken");
// // // // //     } catch {
// // // // //       return null;
// // // // //     }
// // // // //   };

// // // // //   const setTokens = (newAccess: string | null, newRefresh: string | null) => {
// // // // //     try {
// // // // //       if (typeof window !== "undefined") {
// // // // //         if (newAccess) localStorage.setItem("Token", newAccess);
// // // // //         else localStorage.removeItem("Token");
// // // // //         if (newRefresh) localStorage.setItem("refreshToken", newRefresh);
// // // // //         else localStorage.removeItem("refreshToken");
// // // // //       }
// // // // //     } catch {}
// // // // //     setAccessToken(newAccess);
// // // // //     if (newAccess) api.defaults.headers.common["Authorization"] = `Bearer ${newAccess}`;
// // // // //     else delete api.defaults.headers.common["Authorization"];
// // // // //   };

// // // // //   const refreshTokens = async (): Promise<string | null> => {
// // // // //     const refreshToken = getRefreshToken();
// // // // //     if (!refreshToken) return null;
// // // // //     try {
// // // // //       const res = await api.post("/auth/refresh", { refreshToken });
// // // // //       const { accessToken: newAccess, refreshToken: newRefresh } = res.data;
// // // // //       setTokens(newAccess, newRefresh);
// // // // //       return newAccess;
// // // // //     } catch (err) {
// // // // //       console.error("refresh failed", err);
// // // // //       setTokens(null, null);
// // // // //       return null;
// // // // //     }
// // // // //   };

// // // // //   const login = async (phone: string, password: string): Promise<boolean> => {
// // // // //     try {
// // // // //       const res = await api.post("/auth/login", { phone, password });
// // // // //       const { accessToken: newAccess, refreshToken: newRefresh } = res.data;
// // // // //       if (!newAccess) throw new Error("No access token received");
// // // // //       setTokens(newAccess, newRefresh ?? null);
// // // // //       return true;
// // // // //     } catch (err: any) {
// // // // //       console.error("login error", err?.response?.data ?? err.message);
// // // // //       return false;
// // // // //     }
// // // // //   };

// // // // //   const logout = () => {
// // // // //     setTokens(null, null);
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     if (accessToken) api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;

// // // // //     const interceptor = api.interceptors.response.use(
// // // // //       (resp) => resp,
// // // // //       async (error: AxiosError) => {
// // // // //         const originalRequest = (error.config as AxiosRequestConfig | undefined) as
// // // // //           | (AxiosRequestConfig & { _retry?: boolean })
// // // // //           | undefined;

// // // // //         if (!originalRequest || !error.response) return Promise.reject(error);

// // // // //         if (error.response.status === 401 && !originalRequest._retry) {
// // // // //           if (isRefreshing) {
// // // // //             return new Promise((resolve, reject) => {
// // // // //               failedQueue.push({ resolve, reject });
// // // // //             })
// // // // //               .then((token) => {
// // // // //                 if (!originalRequest.headers) originalRequest.headers = {};
// // // // //                 if (token) (originalRequest.headers as any)["Authorization"] = `Bearer ${token}`;
// // // // //                 (originalRequest as any)._retry = true;
// // // // //                 return api(originalRequest);
// // // // //               })
// // // // //               .catch((e) => Promise.reject(e));
// // // // //           }

// // // // //           originalRequest._retry = true;
// // // // //           isRefreshing = true;

// // // // //           return new Promise(async (resolve, reject) => {
// // // // //             try {
// // // // //               const newToken = await refreshTokens();
// // // // //               isRefreshing = false;
// // // // //               processQueue(null, newToken);
// // // // //               if (!newToken) {
// // // // //                 reject(error);
// // // // //                 return;
// // // // //               }
// // // // //               if (!originalRequest.headers) originalRequest.headers = {};
// // // // //               (originalRequest.headers as any)["Authorization"] = `Bearer ${newToken}`;
// // // // //               resolve(api(originalRequest));
// // // // //             } catch (err) {
// // // // //               isRefreshing = false;
// // // // //               processQueue(err, null);
// // // // //               reject(err);
// // // // //             }
// // // // //           });
// // // // //         }

// // // // //         return Promise.reject(error);
// // // // //       }
// // // // //     );

// // // // //     return () => {
// // // // //       api.interceptors.response.eject(interceptor);
// // // // //     };
// // // // //   }, [accessToken]);

// // // // //   const value: AuthContextType = {
// // // // //     accessToken,
// // // // //     isAuthenticated: !!accessToken,
// // // // //     login,
// // // // //     logout,
// // // // //     getAccessToken: () => accessToken,
// // // // //   };

// // // // //   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// // // // // }

// // // // // export default AuthProvider;
// // // // // export function useAuth() {
// // // // //   const ctx = useContext(AuthContext);
// // // // //   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
// // // // //   return ctx;
// // // // // }


// // // // "use client";

// // // // import { createContext, useContext, useEffect, useState } from "react";
// // // // import api from "@/api/axios";

// // // // type AuthContextType = {
// // // //   token: string | null;
// // // //   isAuthenticated: boolean;
// // // //   login: (email: string, password: string) => Promise<boolean>;
// // // //   logout: () => void;
// // // //   getToken: () => string | null;
// // // // };

// // // // const AuthContext = createContext<AuthContextType | null>(null);

// // // // export function AuthProvider({ children }: { children: React.ReactNode }) {
// // // //   const [token, setToken] = useState<string | null>(() => {
// // // //     if (typeof window === "undefined") return null;
// // // //     return localStorage.getItem("token");
// // // //   });

// // // //   /** Attach token to axios on load */
// // // //   useEffect(() => {
// // // //     if (token) {
// // // //       api.defaults.headers.common.Authorization = `Bearer ${token}`;
// // // //     } else {
// // // //       delete api.defaults.headers.common.Authorization;
// // // //     }
// // // //   }, [token]);

// // // //   /** Save token after login */
// // // //   const login = async (email: string, password: string): Promise<boolean> => {
// // // //     try {
// // // //       const res = await api.post("/admins/login", { email, password });

// // // //       const newToken = res.data.token;
// // // //       if (!newToken) throw new Error("Token missing from response");

// // // //       localStorage.setItem("token", newToken);
// // // //       localStorage.setItem("admin", JSON.stringify(res.data.admin));

// // // //       setToken(newToken);

// // // //       return true;
// // // //     } catch (err) {
// // // //       console.error("Login failed", err);
// // // //       return false;
// // // //     }
// // // //   };

// // // //   /** Logout — clear everything */
// // // //   const logout = () => {
// // // //     localStorage.removeItem("token");
// // // //     localStorage.removeItem("admin");

// // // //     setToken(null);

// // // //     window.location.href = "/";
// // // //   };

// // // //   const value: AuthContextType = {
// // // //     token,
// // // //     isAuthenticated: !!token,
// // // //     login,
// // // //     logout,
// // // //     getToken: () => token,
// // // //   };

// // // //   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// // // // }

// // // // export function useAuth() {
// // // //   const ctx = useContext(AuthContext);
// // // //   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
// // // //   return ctx;
// // // // }

// // // // export default AuthProvider;


// // // // "use client";

// // // // import { createContext, useContext, useEffect, useState } from "react";
// // // // import api from "@/api/axios";

// // // // type AuthContextType = {
// // // //   token: string | null;
// // // //   isAuthenticated: boolean;
// // // //   login: (email: string, password: string) => Promise<boolean>;
// // // //   logout: () => void;
// // // //   getToken: () => string | null;
// // // // };

// // // // const AuthContext = createContext<AuthContextType | null>(null);

// // // // export function AuthProvider({ children }: { children: React.ReactNode }) {
// // // //   const [token, setToken] = useState<string | null>(() => {
// // // //     if (typeof window === "undefined") return null;
// // // //     return localStorage.getItem("token");
// // // //   });

// // // //   /** Attach token to axios on load */
// // // //   useEffect(() => {
// // // //     if (token) {
// // // //       api.defaults.headers.common.Authorization = `Bearer ${token}`;
// // // //     } else {
// // // //       delete api.defaults.headers.common.Authorization;
// // // //     }
// // // //   }, [token]);

// // // //   /** Save token after login */
// // // //   const login = async (email: string, password: string): Promise<boolean> => {
// // // //     try {
// // // //       const res = await api.post("/admins/login", { email, password });
// // // //       const newToken = res.data.token;
// // // //       if (!newToken) throw new Error("Token missing from response");

// // // //       localStorage.setItem("token", newToken);
// // // //       localStorage.setItem("admin", JSON.stringify(res.data.admin));
// // // //       localStorage.setItem("refreshToken", res.data.refreshToken);

// // // //       setToken(newToken);

// // // //       return true;
// // // //     } catch (err) {
// // // //       console.error("Login failed", err);
// // // //       return false;
// // // //     }
// // // //   };

// // // //   /** Logout — clear everything */
// // // //   const logout = () => {
// // // //     localStorage.removeItem("token");
// // // //     localStorage.removeItem("admin");
// // // //     localStorage.removeItem("refreshToken");

// // // //     setToken(null);
// // // //     window.location.href = "/";
// // // //   };

// // // //   /** Auto-refresh token every 14 minutes */
// // // //   useEffect(() => {
// // // //   const REFRESH_INTERVAL = 13 * 60 * 1000; // refresh BEFORE expiry

// // // //   const interval = setInterval(async () => {
// // // //     const refreshToken = localStorage.getItem("refreshToken");
// // // //     if (!refreshToken) return;

// // // //     try {
// // // //       const res = await api.post("/admins/refresh-token", {
// // // //         refreshToken,
// // // //       });

// // // //       // 🔹 many APIs return accessToken (NOT token)
// // // //       const newToken =
// // // //         res.data.token ||
// // // //         res.data.accessToken ||
// // // //         res.data.jwt ||
// // // //         null;

// // // //       if (!newToken) {
// // // //         console.warn("⚠ refresh token API returned no token");
// // // //         return; // ❌ DO NOT logout here
// // // //       }

// // // //       localStorage.setItem("token", newToken);
// // // //       setToken(newToken);
// // // //       api.defaults.headers.common.Authorization = `Bearer ${newToken}`;
// // // //     } catch (err) {
// // // //       console.error("⚠ Token refresh failed — will retry", err);
// // // //       // ❌ DO NOT LOGOUT — allow retry on next interval
// // // //     }
// // // //   }, REFRESH_INTERVAL);

// // // //   return () => clearInterval(interval);
// // // // }, []);


// // // //   const value: AuthContextType = {
// // // //     token,
// // // //     isAuthenticated: !!token,
// // // //     login,
// // // //     logout,
// // // //     getToken: () => token,
// // // //   };

// // // //   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// // // // }

// // // // export function useAuth() {
// // // //   const ctx = useContext(AuthContext);
// // // //   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
// // // //   return ctx;
// // // // }

// // // // export default AuthProvider;

// // // "use client";

// // // import { createContext, useContext, useEffect, useState } from "react";
// // // import api from "@/api/axios";

// // // type AuthContextType = {
// // //   token: string | null;
// // //   isAuthenticated: boolean;
// // //   login: (email: string, password: string) => Promise<boolean>;
// // //   logout: () => void;
// // //   getToken: () => string | null;
// // // };

// // // const AuthContext = createContext<AuthContextType | null>(null);

// // // export function AuthProvider({ children }: { children: React.ReactNode }) {
// // //   const [token, setToken] = useState<string | null>(() => {
// // //     if (typeof window === "undefined") return null;
// // //     return localStorage.getItem("token");
// // //   });

// // //   /** Attach token to axios and setup refresh interceptor */
// // //   useEffect(() => {
// // //     // Attach token to axios
// // //     if (token) {
// // //       api.defaults.headers.common.Authorization = `Bearer ${token}`;
// // //     } else {
// // //       delete api.defaults.headers.common.Authorization;
// // //     }

// // //     /** Axios response interceptor for 401 (expired token) */
// // //     const interceptor = api.interceptors.response.use(
// // //       (response) => response,
// // //       async (error) => {
// // //         const originalRequest = error.config;

// // //         if (error.response?.status === 401 && !originalRequest._retry) {
// // //           originalRequest._retry = true;
// // //           const refreshToken = localStorage.getItem("refreshToken");

// // //           if (!refreshToken) return Promise.reject(error);

// // //           try {
// // //             const res = await api.post("/admins/refresh-token", { refreshToken });
// // //             const newToken = res.data.token || res.data.accessToken || res.data.jwt;

// // //             if (!newToken) {
// // //               console.warn("⚠ Refresh token API returned no token");
// // //               return Promise.reject(error);
// // //             }

// // //             // Save new token
// // //             localStorage.setItem("token", newToken);
// // //             setToken(newToken);
// // //             originalRequest.headers.Authorization = `Bearer ${newToken}`;

// // //             // Retry original request
// // //             return api(originalRequest);
// // //           } catch (err) {
// // //             console.error("⚠ Token refresh failed during retry", err);
// // //             logout(); // optional: logout if refresh fails completely
// // //             return Promise.reject(err);
// // //           }
// // //         }

// // //         return Promise.reject(error);
// // //       }
// // //     );

// // //     return () => {
// // //       api.interceptors.response.eject(interceptor); // cleanup on unmount
// // //     };
// // //   }, [token]);

// // //   /** Save token after login */
// // //   const login = async (email: string, password: string): Promise<boolean> => {
// // //     try {
// // //       const res = await api.post("/admins/login", { email, password });
// // //       const newToken = res.data.token;
// // //       if (!newToken) throw new Error("Token missing from response");

// // //       localStorage.setItem("token", newToken);
// // //       localStorage.setItem("admin", JSON.stringify(res.data.admin));
// // //       localStorage.setItem("refreshToken", res.data.refreshToken);

// // //       setToken(newToken);
// // //       return true;
// // //     } catch (err) {
// // //       console.error("Login failed", err);
// // //       return false;
// // //     }
// // //   };

// // //   /** Logout — clear everything */
// // //   const logout = () => {
// // //     localStorage.removeItem("token");
// // //     localStorage.removeItem("admin");
// // //     localStorage.removeItem("refreshToken");

// // //     setToken(null);
// // //     window.location.href = "/";
// // //   };

// // //   const value: AuthContextType = {
// // //     token,
// // //     isAuthenticated: !!token,
// // //     login,
// // //     logout,
// // //     getToken: () => token,
// // //   };

// // //   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// // // }

// // // export function useAuth() {
// // //   const ctx = useContext(AuthContext);
// // //   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
// // //   return ctx;
// // // }

// // // export default AuthProvider;


// // "use client";

// // import { createContext, useContext, useEffect, useState } from "react";
// // import api from "@/api/axios";

// // // ======================= TYPES =======================
// // export type AuthContextType = {
// //   token: string | null;
// //   isAuthenticated: boolean;
// //   login: (email: string, password: string) => Promise<boolean>;
// //   logout: () => void;
// //   getToken: () => string | null;
// // };

// // // ======================= CONTEXT =======================
// // export const AuthContext = createContext<AuthContextType | null>(null);

// // // ======================= PROVIDER =======================
// // export function AuthProvider({ children }: { children: React.ReactNode }) {
// //   const [token, setToken] = useState<string | null>(() => {
// //     if (typeof window === "undefined") return null;
// //     return localStorage.getItem("token");
// //   });

// //   // Attach token to axios and handle automatic refresh
// //   useEffect(() => {
// //     // Attach token to axios
// //     if (token) {
// //       api.defaults.headers.common.Authorization = `Bearer ${token}`;
// //     } else {
// //       delete api.defaults.headers.common.Authorization;
// //     }

// //     // Axios response interceptor for expired tokens
// //     const interceptor = api.interceptors.response.use(
// //       (response) => response,
// //       async (error) => {
// //         const originalRequest = error.config;

// //         if (error.response?.status === 401 && !originalRequest._retry) {
// //           originalRequest._retry = true;
// //           const refreshToken = localStorage.getItem("refreshToken");

// //           if (!refreshToken) return Promise.reject(error);

// //           try {
// //             const res = await api.post("/admins/refresh-token", { refreshToken });
// //             const newToken = res.data.token || res.data.accessToken || res.data.jwt;

// //             if (!newToken) {
// //               console.warn("⚠ Refresh token API returned no token");
// //               return Promise.reject(error);
// //             }

// //             // Save new token and update axios header
// //             localStorage.setItem("token", newToken);
// //             setToken(newToken);
// //             originalRequest.headers.Authorization = `Bearer ${newToken}`;

// //             // Retry original request
// //             return api(originalRequest);
// //           } catch (err) {
// //             console.error("⚠ Token refresh failed", err);
// //             logout(); // optional: logout if refresh fails completely
// //             return Promise.reject(err);
// //           }
// //         }

// //         return Promise.reject(error);
// //       }
// //     );

// //     // Cleanup on unmount
// //     return () => api.interceptors.response.eject(interceptor);
// //   }, [token]);

// //   // ======================= LOGIN =======================
// //   const login = async (email: string, password: string): Promise<boolean> => {
// //     try {
// //       const res = await api.post("/admins/login", { email, password });
// //       const newToken = res.data.token;
// //       if (!newToken) throw new Error("Token missing from response");

// //       localStorage.setItem("token", newToken);
// //       localStorage.setItem("admin", JSON.stringify(res.data.admin));
// //       localStorage.setItem("refreshToken", res.data.refreshToken);

// //       setToken(newToken);
// //       return true;
// //     } catch (err) {
// //       console.error("Login failed", err);
// //       return false;
// //     }
// //   };

// //   // ======================= LOGOUT =======================
// //   const logout = () => {
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("admin");
// //     localStorage.removeItem("refreshToken");

// //     setToken(null);
// //     window.location.href = "/";
// //   };

// //   // ======================= CONTEXT VALUE =======================
// //   const value: AuthContextType = {
// //     token,
// //     isAuthenticated: !!token,
// //     login,
// //     logout,
// //     getToken: () => token,
// //   };

// //   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// // }

// // // ======================= HOOK =======================
// // export function useAuth() {
// //   const ctx = useContext(AuthContext);
// //   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
// //   return ctx;
// // }


// "use client";

// import { createContext, useContext, useEffect, useState } from "react";
// import api from "@/api/axios";
// import { jwtDecode } from "jwt-decode";

// type DecodedToken = {
//   exp: number; // expiry in seconds
// };

// export type AuthContextType = {
//   token: string | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string) => Promise<boolean>;
//   logout: () => void;
//   getToken: () => string | null;
// };

// export const AuthContext = createContext<AuthContextType | null>(null);

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [token, setToken] = useState<string | null>(() =>
//     typeof window === "undefined" ? null : localStorage.getItem("token")
//   );

//   const [showExpiryPopup, setShowExpiryPopup] = useState(false);

//   // ================= TOKEN → AXIOS BINDING + AUTO REFRESH =================
//   useEffect(() => {
//     if (token) {
//       api.defaults.headers.common.Authorization = `Bearer ${token}`;
//     } else {
//       delete api.defaults.headers.common.Authorization;
//     }

//     const interceptor = api.interceptors.response.use(
//       (res) => res,
//       async (error) => {
//         const originalRequest = error.config;

//         if (error.response?.status === 401 && !originalRequest._retry) {
//           originalRequest._retry = true;

//           const refreshToken = localStorage.getItem("refreshToken");
//           if (!refreshToken) return Promise.reject(error);

//           try {
//             const res = await api.post("/admins/refresh-token", { refreshToken });

//             const newToken =
//               res.data.token || res.data.accessToken || res.data.jwt;

//             if (!newToken) return Promise.reject(error);

//             localStorage.setItem("token", newToken);
//             setToken(newToken);

//             originalRequest.headers.Authorization = `Bearer ${newToken}`;
//             return api(originalRequest);
//           } catch (err) {
//             logout();
//             return Promise.reject(err);
//           }
//         }

//         return Promise.reject(error);
//       }
//     );

//     return () => api.interceptors.response.eject(interceptor);
//   }, [token]);

//   // ================= POPUP: CHECK TOKEN EXPIRY =================
//   useEffect(() => {
//     if (!token) return;

//     try {
//       const decoded = jwtDecode<DecodedToken>(token);
//       if (!decoded?.exp) return;

//       const expiryMs = decoded.exp * 1000;
//       const now = Date.now();

//       const timeLeft = expiryMs - now;

//       // Show popup 1 minute before expiry
//       if (timeLeft > 0) {
//         const warnAt = timeLeft - 60_000;

//         const timeout = setTimeout(() => {
//           setShowExpiryPopup(true);
//         }, Math.max(warnAt, 1000));

//         return () => clearTimeout(timeout);
//       }
//     } catch {
//       console.warn("Failed to decode token");
//     }
//   }, [token]);

//   // ================= HANDLE POPUP RESPONSE =================
//   const refreshSession = async () => {
//     const refreshToken = localStorage.getItem("refreshToken");
//     if (!refreshToken) return logout();

//     try {
//       const res = await api.post("/admins/refresh-token", { refreshToken });

//       const newToken =
//         res.data.token || res.data.accessToken || res.data.jwt;

//       localStorage.setItem("token", newToken);
//       setToken(newToken);

//       setShowExpiryPopup(false);
//     } catch {
//       logout();
//     }
//   };

//   // ================= LOGIN =================
//   const login = async (email: string, password: string) => {
//     try {
//       const res = await api.post("/admins/login", { email, password });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("refreshToken", res.data.refreshToken);
//       localStorage.setItem("admin", JSON.stringify(res.data.admin));

//       setToken(res.data.token);
//       return true;
//     } catch {
//       return false;
//     }
//   };

//   // ================= LOGOUT =================
//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("refreshToken");
//     localStorage.removeItem("admin");

//     setToken(null);
//     window.location.href = "/";
//   };

//   const value: AuthContextType = {
//     token,
//     isAuthenticated: !!token,
//     login,
//     logout,
//     getToken: () => token,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}

//       {/* ================= EXPIRY POPUP UI ================= */}
//       {showExpiryPopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
//           <div className="bg-white rounded-xl p-6 shadow-xl w-[340px]">
//             <h3 className="text-lg font-semibold mb-2">
//               Session Expiring Soon
//             </h3>
//             <p className="text-sm mb-4">
//               Your login session is about to expire. Would you like to continue?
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
// };

// export const AuthContext = createContext<AuthContextType | null>(null);

// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [token, setToken] = useState<string | null>(null);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [showExpiryPopup, setShowExpiryPopup] = useState(false);

//   // ================= LOAD TOKEN ON APP START =================
//   useEffect(() => {
//     const saved = localStorage.getItem("token");
//     if (saved) {
//       setToken(saved);
//       setIsAuthenticated(true);
//     }
//   }, []);

//   // ================= UPDATE AUTH FLAG WHEN TOKEN CHANGES =================
//   useEffect(() => {
//     setIsAuthenticated(!!token);

//     if (token) {
//       api.defaults.headers.common.Authorization = `Bearer ${token}`;
//     } else {
//       delete api.defaults.headers.common.Authorization;
//     }
//   }, [token]);

//   // ================= AXIOS TOKEN REFRESH =================
//   useEffect(() => {
//     const interceptor = api.interceptors.response.use(
//       (res) => res,
//       async (error) => {
//         const original = error.config;

//         if (error.response?.status === 401 && !original._retry) {
//           original._retry = true;

//           const refreshToken = localStorage.getItem("refreshToken");
//           if (!refreshToken) return Promise.reject(error);

//           try {
//             const res = await api.post("/admins/refresh-token", { refreshToken });

//             const newToken =
//               res.data.token || res.data.accessToken || res.data.jwt;

//             if (!newToken) return Promise.reject(error);

//             localStorage.setItem("token", newToken);
//             setToken(newToken);

//             original.headers.Authorization = `Bearer ${newToken}`;
//             return api(original);
//           } catch (err) {
//             logout();
//             return Promise.reject(err);
//           }
//         }

//         return Promise.reject(error);
//       }
//     );

//     return () => api.interceptors.response.eject(interceptor);
//   }, []);

//   // ================= POPUP BEFORE TOKEN EXPIRY =================
//   useEffect(() => {
//     if (!token) return;

//     try {
//       const decoded = jwtDecode<DecodedToken>(token);
//       if (!decoded?.exp) return;

//       const expiryMs = decoded.exp * 1000;
//       const now = Date.now();
//       const timeLeft = expiryMs - now;

//       if (timeLeft > 0) {
//         const warnAt = timeLeft - 60000;

//         const timeout = setTimeout(() => {
//           setShowExpiryPopup(true);
//         }, Math.max(warnAt, 1000));

//         return () => clearTimeout(timeout);
//       }
//     } catch {
//       console.warn("Invalid token");
//     }
//   }, [token]);

//   // ================= REFRESH SESSION =================
//   const refreshSession = async () => {
//     const refreshToken = localStorage.getItem("refreshToken");
//     if (!refreshToken) return logout();

//     try {
//       const res = await api.post("/admins/refresh-token", { refreshToken });

//       const newToken =
//         res.data.token || res.data.accessToken || res.data.jwt;

//       localStorage.setItem("token", newToken);
//       setToken(newToken);

//       setShowExpiryPopup(false);
//     } catch {
//       logout();
//     }
//   };

//   // ================= LOGIN =================
//   const login = async (email: string, password: string) => {
//     try {
//       const res = await api.post("/admins/login", { email, password });

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("refreshToken", res.data.refreshToken);
//       localStorage.setItem("admin", JSON.stringify(res.data.admin));

//       setToken(res.data.token);
//       setIsAuthenticated(true);

//       return true;
//     } catch {
//       return false;
//     }
//   };

//   // ================= LOGOUT =================
//   const logout = () => {
//   // 1️⃣ Clear everything from localStorage
//   localStorage.clear();

//   // 2️⃣ Reset auth state
//   setToken(null);
//   setIsAuthenticated(false);

//   // 3️⃣ Remove axios auth header
//   delete api.defaults.headers.common.Authorization;

//   // 4️⃣ Redirect to login page
//   window.location.replace("/");
// };


//   const value: AuthContextType = {
//     token,
//     isAuthenticated,
//     login,
//     logout,
//     getToken: () => token,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}

//       {/* ================= EXPIRY POPUP ================= */}
//       {showExpiryPopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
//           <div className="bg-white rounded-xl p-6 shadow-xl w-[340px]">
//             <h3 className="text-lg font-semibold mb-2">Session Expiring Soon</h3>
//             <p className="text-sm mb-4">
//               Your login session is about to expire. Continue session?
//             </p>

//             <div className="flex justify-end gap-2">
//               <button className="px-3 py-2 rounded-lg border" onClick={logout}>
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

import { createContext, useContext, useEffect, useState } from "react";
import api from "@/api/axios";
import { jwtDecode } from "jwt-decode";

type DecodedToken = {
  exp: number;
};

export type AuthContextType = {
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  getToken: () => string | null;
  refreshSession: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showExpiryPopup, setShowExpiryPopup] = useState(false);

  // ================= LOAD TOKEN ON APP START =================
  useEffect(() => {
    const saved = localStorage.getItem("token");
    if (saved) {
      setToken(saved);
      setIsAuthenticated(true);
    }
  }, []);

  // ================= UPDATE AUTH FLAG WHEN TOKEN CHANGES =================
  useEffect(() => {
    setIsAuthenticated(!!token);

    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [token]);

  // ================= AXIOS TOKEN REFRESH =================
  useEffect(() => {
    const interceptor = api.interceptors.response.use(
      (res) => res,
      async (error) => {
        const original = error.config;

        if (error.response?.status === 401 && !original._retry) {
          original._retry = true;

          const refreshToken = localStorage.getItem("refreshToken");
          if (!refreshToken) return Promise.reject(error);

          try {
            const res = await api.post("/admins/refresh-token", { refreshToken });

            const newToken = res.data.token || res.data.accessToken || res.data.jwt;

            if (!newToken) return Promise.reject(error);

            localStorage.setItem("token", newToken);
            api.defaults.headers.common.Authorization = `Bearer ${newToken}`;
            setToken(newToken);

            // Update admin info if returned
            if (res.data.admin) {
              localStorage.setItem("admin", JSON.stringify(res.data.admin));
            }

            original.headers.Authorization = `Bearer ${newToken}`;
            return api(original);
          } catch {
            logout();
            return Promise.reject(error);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => api.interceptors.response.eject(interceptor);
  }, []);

  // ================= POPUP BEFORE TOKEN EXPIRY =================
  useEffect(() => {
    if (!token) return;

    try {
      const decoded = jwtDecode<DecodedToken>(token);
      if (!decoded?.exp) return;

      const expiryMs = decoded.exp * 1000;
      const now = Date.now();
      const timeLeft = expiryMs - now;

      if (timeLeft > 0) {
        const warnAt = timeLeft - 60000; // 1 min before expiry
        const timeout = setTimeout(() => setShowExpiryPopup(true), Math.max(warnAt, 1000));
        return () => clearTimeout(timeout);
      }
    } catch {
      console.warn("Invalid token");
    }
  }, [token]);

  // ================= REFRESH SESSION =================
  const refreshSession = async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) return logout();

    try {
      const res = await api.post("/admins/refresh-token", { refreshToken });

      const newToken = res.data.token || res.data.accessToken || res.data.jwt;
      localStorage.setItem("token", newToken);
      api.defaults.headers.common.Authorization = `Bearer ${newToken}`;
      setToken(newToken);

      if (res.data.admin) {
        localStorage.setItem("admin", JSON.stringify(res.data.admin));
      }

      setShowExpiryPopup(false);
    } catch {
      logout();
    }
  };

  // ================= LOGIN =================
  const login = async (email: string, password: string) => {
    try {
      const res = await api.post("/admins/login", { email, password });

      localStorage.setItem("token", res.data.token || res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      localStorage.setItem("admin", JSON.stringify(res.data.admin));

      setToken(res.data.token || res.data.accessToken);
      setIsAuthenticated(true);

      return true;
    } catch {
      return false;
    }
  };

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.clear();
    setToken(null);
    setIsAuthenticated(false);
    delete api.defaults.headers.common.Authorization;
    window.location.replace("/login");
  };

  const value: AuthContextType = {
    token,
    isAuthenticated,
    login,
    logout,
    getToken: () => token,
    refreshSession,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}

      {/* ================= EXPIRY POPUP ================= */}
      {showExpiryPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-xl p-6 shadow-xl w-[340px]">
            <h3 className="text-lg font-semibold mb-2">Session Expiring Soon</h3>
            <p className="text-sm mb-4">
              Your login session is about to expire. Continue session?
            </p>

            <div className="flex justify-end gap-2">
              <button className="px-3 py-2 rounded-lg border" onClick={logout}>
                Logout
              </button>

              <button
                className="px-3 py-2 rounded-lg bg-blue-600 text-white"
                onClick={refreshSession}
              >
                Continue Session
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
