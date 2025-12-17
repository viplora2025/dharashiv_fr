// src/context/AuthContext.tsx
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import api from "@/api/axios";
import type { AxiosRequestConfig, AxiosError } from "axios";

type AuthContextType = {
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  getAccessToken: () => string | null;
};

const AuthContext = createContext<AuthContextType | null>(null);

let isRefreshing = false;
let failedQueue: Array<{ resolve: (val?: any) => void; reject: (err?: any) => void; }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token)));
  failedQueue = [];
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(() => {
    try {
      if (typeof window === "undefined") return null;
      return localStorage.getItem("accessToken");
    } catch {
      return null;
    }
  });

  const getRefreshToken = () => {
    try {
      if (typeof window === "undefined") return null;
      return localStorage.getItem("refreshToken");
    } catch {
      return null;
    }
  };

  const setTokens = (newAccess: string | null, newRefresh: string | null) => {
    try {
      if (typeof window !== "undefined") {
        if (newAccess) localStorage.setItem("accessToken", newAccess);
        else localStorage.removeItem("accessToken");
        if (newRefresh) localStorage.setItem("refreshToken", newRefresh);
        else localStorage.removeItem("refreshToken");
      }
    } catch {}
    setAccessToken(newAccess);
    if (newAccess) api.defaults.headers.common["Authorization"] = `Bearer ${newAccess}`;
    else delete api.defaults.headers.common["Authorization"];
  };

  const refreshTokens = async (): Promise<string | null> => {
    const refreshToken = getRefreshToken();
    if (!refreshToken) return null;
    try {
      const res = await api.post("/auth/refresh", { refreshToken });
      const { accessToken: newAccess, refreshToken: newRefresh } = res.data;
      setTokens(newAccess, newRefresh);
      return newAccess;
    } catch (err) {
      console.error("refresh failed", err);
      setTokens(null, null);
      return null;
    }
  };

  const login = async (phone: string, password: string): Promise<boolean> => {
    try {
      const res = await api.post("/auth/login", { phone, password });
      const { accessToken: newAccess, refreshToken: newRefresh } = res.data;
      if (!newAccess) throw new Error("No access token received");
      setTokens(newAccess, newRefresh ?? null);
      return true;
    } catch (err: any) {
      console.error("login error", err?.response?.data ?? err.message);
      return false;
    }
  };

  const logout = () => {
    setTokens(null, null);
  };

  useEffect(() => {
    if (accessToken) api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;

    const interceptor = api.interceptors.response.use(
      (resp) => resp,
      async (error: AxiosError) => {
        const originalRequest = (error.config as AxiosRequestConfig | undefined) as
          | (AxiosRequestConfig & { _retry?: boolean })
          | undefined;

        if (!originalRequest || !error.response) return Promise.reject(error);

        if (error.response.status === 401 && !originalRequest._retry) {
          if (isRefreshing) {
            return new Promise((resolve, reject) => {
              failedQueue.push({ resolve, reject });
            })
              .then((token) => {
                if (!originalRequest.headers) originalRequest.headers = {};
                if (token) (originalRequest.headers as any)["Authorization"] = `Bearer ${token}`;
                (originalRequest as any)._retry = true;
                return api(originalRequest);
              })
              .catch((e) => Promise.reject(e));
          }

          originalRequest._retry = true;
          isRefreshing = true;

          return new Promise(async (resolve, reject) => {
            try {
              const newToken = await refreshTokens();
              isRefreshing = false;
              processQueue(null, newToken);
              if (!newToken) {
                reject(error);
                return;
              }
              if (!originalRequest.headers) originalRequest.headers = {};
              (originalRequest.headers as any)["Authorization"] = `Bearer ${newToken}`;
              resolve(api(originalRequest));
            } catch (err) {
              isRefreshing = false;
              processQueue(err, null);
              reject(err);
            }
          });
        }

        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(interceptor);
    };
  }, [accessToken]);

  const value: AuthContextType = {
    accessToken,
    isAuthenticated: !!accessToken,
    login,
    logout,
    getAccessToken: () => accessToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
