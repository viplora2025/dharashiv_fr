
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
  const popupTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
