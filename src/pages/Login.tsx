



"use client";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/api/axios";
import { X, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-toastify";

/* ================= TYPES ================= */
interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  role: string;
  name?: string;
  email?: string;
  id?: string;
}

interface NormalizedAdmin {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  id?: string;
}

const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpEmail, setOtpEmail] = useState(""); // Stores the email used for OTP to prevent conflicts

  /* ================= HANDLE LOGIN ================= */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setErrorMsg("Email and password are required");
      return;
    }

    setLoading(true);

    try {
      const role = await login(trimmedEmail, password);

      if (role) {
        if (role === "staff") {
          navigate("/dashboard/dailyVisit", { replace: true });
        } else {
          navigate("/dashboard", { replace: true });
        }
      } else {
        setErrorMsg("Invalid email or password");
      }
    } catch (err: any) {
      console.error("Login component error:", err);
      setErrorMsg("Login failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= SEND OTP ================= */
  const sendOtp = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return toast.error("Email required");

    setOtpLoading(true);
    try {
      await api.post("/admins/forgot-password", { email: trimmedEmail });
      // Added success toast message
      toast.success("OTP sent successfully");
      setOtpSent(true);
      setOtpEmail(trimmedEmail); // Lock the email used for OTP
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to send OTP");
    } finally {
      setOtpLoading(false);
    }
  };

  /* ================= RESET PASSWORD ================= */
  const resetPassword = async () => {
    if (!otp || !newPassword || !confirmPassword) return toast.error("All fields are required");

    // Check if passwords match
    if (newPassword !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    setResetLoading(true);
    try {
      await api.post("/admins/reset-password", {
        email: otpEmail, // Use the locked email 
        otp: otp.trim(),
        newPassword
      });
      toast.success("Password reset successful");
      setShowForgot(false);
      setOtpSent(false);
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
      setOtpEmail("");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Reset failed");
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <>
      {/* ================= LOGIN FORM ================= */}
      <div className="min-h-screen w-full flex overflow-hidden">
        <div className="w-full flex items-center justify-center bg-orange-500">
          <div className="w-3/4 max-w-sm h-[400px] bg-white rounded-xl shadow-xl p-6 flex flex-col justify-center">
            <form onSubmit={handleLogin}>
              <h2 className="text-2xl font-bold text-black text-center mb-2">Admin Panel Login</h2>
              <p className="text-sm text-center text-gray-500 mb-4">Only Admin & Super Admin allowed</p>

              {errorMsg && <p className="text-red-600 text-sm text-center mb-3">{errorMsg}</p>}

              <input
                type="email"
                placeholder="Email"
                className="w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              {/* ===== PASSWORD ===== */}
              <div className="relative mb-3">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span
                  className="absolute right-3 top-2.5 cursor-pointer text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Login"}
              </button>

              <p
                onClick={() => setShowForgot(true)}
                className="text-sm text-orange-600 text-center mt-3 cursor-pointer underline"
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
          <div className="relative bg-white p-6 rounded-lg w-full max-w-md bg-opacity-100 z-10">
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
                <button
                  onClick={sendOtp}
                  disabled={otpLoading}
                  className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition disabled:opacity-50"
                >
                  {otpLoading ? "Sending OTP..." : "Send OTP"}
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
                {/* ===== CONFIRM PASSWORD ===== */}
                <div className="relative mb-3">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 pr-10"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <span className="absolute right-3 top-2.5 cursor-pointer text-gray-600" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </span>
                </div>
                <button
                  onClick={resetPassword}
                  disabled={resetLoading}
                  className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition disabled:opacity-50"
                >
                  {resetLoading ? "Verifying..." : "Reset Password"}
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
