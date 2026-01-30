



"use client";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/api/axios";
import { X, Eye, EyeOff } from "lucide-react";
import { jwtDecode } from "jwt-decode";

/* ================= TYPES ================= */
interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  role: string;
}

interface NormalizedAdmin {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
}

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);

  /* ================= HANDLE LOGIN ================= */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email || !password) {
      setErrorMsg("Email and password are required");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post<LoginResponse>("/admins/login", { email, password });
      console.log("Login response:", res.data);

      const { accessToken, refreshToken, role } = res.data;

      // Store tokens
      localStorage.setItem("token", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("role", role);

      // Decode JWT safely
      let decoded: any = {};
      try {
        decoded = jwtDecode(accessToken);
      } catch (err) {
        console.warn("JWT decode failed:", err);
      }

      // Normalize admin object
      const normalizedAdmin: NormalizedAdmin = {
        _id: decoded._id || decoded.id || "", // fallback if no _id
        name: decoded.name ?? "Admin",
        email: decoded.email ?? email,
        phone: decoded.phone ?? "N/A",
        role: decoded.role ?? role ?? "admin",
      };

      localStorage.setItem("admin", JSON.stringify(normalizedAdmin));
      console.log("Admin stored successfully:", normalizedAdmin);

      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      console.error("Login error:", err.response?.data || err.message);
      setErrorMsg(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= SEND OTP ================= */
  const sendOtp = async () => {
    if (!email) return alert("Email required");

    try {
      await api.post("/admins/forgot-password", { email });
      setOtpSent(true);
    } catch (err: any) {
      alert(err?.response?.data?.message || "Failed to send OTP");
    }
  };

  /* ================= RESET PASSWORD ================= */
  const resetPassword = async () => {
    if (!otp || !newPassword) return alert("All fields required");

    try {
      await api.post("/admins/reset-password", { email, otp, newPassword });
      alert("Password reset successful");
      setShowForgot(false);
      setOtpSent(false);
      setOtp("");
      setNewPassword("");
    } catch (err: any) {
      alert(err?.response?.data?.message || "Reset failed");
    }
  };

  return (
    <>
      {/* ================= LOGIN FORM ================= */}
      <div className="min-h-screen w-full flex overflow-hidden bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="w-full flex items-center justify-center bg-orange-500 dark:bg-gray-800">
          <div className="w-3/4 max-w-sm h-[400px] bg-white dark:bg-gray-900 rounded-xl shadow-xl p-6 flex flex-col justify-center border border-gray-100 dark:border-gray-700">
            <form onSubmit={handleLogin} className="dark:text-white">
              <h2 className="text-2xl font-bold text-center mb-2">Admin Panel Login</h2>
              <p className="text-sm text-center text-gray-500 dark:text-gray-400 mb-4">Only Admin & Super Admin allowed</p>

              {errorMsg && <p className="text-red-600 dark:text-red-400 text-sm text-center mb-3">{errorMsg}</p>}

              <input
                type="email"
                placeholder="Email"
                className="w-full border dark:border-gray-700 p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white dark:bg-gray-800 dark:text-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              {/* ===== PASSWORD ===== */}
              <div className="relative mb-3">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full border dark:border-gray-700 p-2 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 pr-10 bg-white dark:bg-gray-800 dark:text-white"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span
                  className="absolute right-3 top-2.5 cursor-pointer text-gray-600 dark:text-gray-400"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition disabled:opacity-50 dark:bg-orange-600 dark:hover:bg-orange-700"
              >
                {loading ? "Signing in..." : "Login"}
              </button>

              <p
                onClick={() => setShowForgot(true)}
                className="text-sm text-orange-600 dark:text-orange-400 text-center mt-3 cursor-pointer underline"
              >
                Forgot Password?
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* ================= FORGOT PASSWORD MODAL ================= */}
      {showForgot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowForgot(false)} />
          <div className="relative bg-white p-6 rounded-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg">Reset Password</h3>
              <X className="cursor-pointer" onClick={() => setShowForgot(false)} />
            </div>
            {!otpSent ? (
              <>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button onClick={sendOtp} className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition">
                  Send OTP
                </button>
              </>
            ) : (
              <>
                <input
                  placeholder="OTP"
                  className="w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
                <div className="relative mb-3">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    placeholder="New Password"
                    className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 pr-10"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <span className="absolute right-3 top-2.5 cursor-pointer text-gray-600" onClick={() => setShowNewPassword(!showNewPassword)}>
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </span>
                </div>
                <button onClick={resetPassword} className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition">
                  Reset Password
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default AdminLogin;
