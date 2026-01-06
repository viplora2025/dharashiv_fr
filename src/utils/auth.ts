// src/utils/auth.ts
import api from "@/api/axios";

export const logout = async () => {
  try {
    // Optional: call backend to invalidate refresh token
    const refreshToken = localStorage.getItem("refreshToken");
    if (refreshToken) {
      await api.post("/auth/logout", { refreshToken });
    }
  } catch (err) {
    console.warn("Logout request failed", err);
  } finally {
    // Clear all local storage
    localStorage.clear();

    // Redirect to login
    window.location.href = "/login";
  }
};
