
// "use client";

// import React, { useEffect, useState } from "react";
// import { useAuth } from "@/components/ui/AuthContext";
// import Input from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import bgSmall from "@/assets/images/image1 (2).png";

// import {
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
//   CardFooter,
// } from "@/components/ui/card";
// import { X } from "lucide-react";

// export default function Login() {
//   const { login } = useAuth();

//   const [username, setUsername] = useState<string>("");
//   const [password, setPassword] = useState<string>("");
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);
//   const [touched, setTouched] = useState({ username: false, password: false });
//   const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
//   const [remember, setRemember] = useState<boolean>(false);
//   const [showForgot, setShowForgot] = useState<boolean>(false);
//   const [resetEmail, setResetEmail] = useState<string>("");

//   useEffect(() => {
//     const saved = localStorage.getItem("rememberedUsername");
//     if (saved) {
//       setUsername(saved);
//       setRemember(true);
//     }
//   }, []);

//   const validate = () => {
//     const next: { username?: string; password?: string } = {};
//     if (!username || username.trim().length === 0) next.username = "Username is required";
//     else if (username.length < 3) next.username = "Username must be at least 3 characters";

//     if (!password || password.length === 0) next.password = "Password is required";
//     else if (password.length < 6) next.password = "Password must be at least 6 characters";

//     setErrors(next);
//     return Object.keys(next).length === 0;
//   };

//   useEffect(() => {
//     const next: { username?: string; password?: string } = {};
//     if (touched.username) {
//       if (!username) next.username = "Username is required";
//       else if (username.length < 3) next.username = "Username must be at least 3 characters";
//     }
//     if (touched.password) {
//       if (!password) next.password = "Password is required";
//       else if (password.length < 6) next.password = "Password must be at least 6 characters";
//     }
//     setErrors((prev) => ({ ...prev, ...next }));
//   }, [username, password, touched.username, touched.password]);

//   const handleSubmit = async (e?: React.FormEvent) => {
//     e?.preventDefault();
//     setErrorMsg(null);
//     if (!validate()) return;

//     setLoading(true);
//     try {
//       const success = await login(username, password);
//       setLoading(false);

//       if (!success) {
//         setErrorMsg("Invalid credentials — please try again.");
//         return;
//       }

//       if (remember) localStorage.setItem("rememberedUsername", username);
//       else localStorage.removeItem("rememberedUsername");
//     } catch (err: any) {
//       console.error(err);
//       setLoading(false);
//       setErrorMsg(err?.message ?? "Something went wrong. Try again later.");
//     }
//   };

//   const handleResetRequest = async (e?: React.FormEvent) => {
//     e?.preventDefault();
//     if (!resetEmail) {
//       alert("Enter a valid email/username to reset.");
//       return;
//     }
//     setShowForgot(false);
//     alert(`If ${resetEmail} exists, a password reset link was sent (mock).`);
//     setResetEmail("");
//   };

//   return (
//     <>
//       {/* MAIN SCREEN: no scrollbar (overflow-hidden), split layout */}
//       <div className="min-h-screen w-full flex overflow-hidden">

//         {/* LEFT SIDE — IMAGE (use explicit width+height limits so it doesn't cause scroll) */}
//         <div className="w-[80%] flex justify-center items-stretch p-0 overflow-hidden">
//           <img
//             src={bgSmall}
//             alt="Login Background"
//             className="w-auto h-full object-cover"
//             style={{ pointerEvents: "none", userSelect: "none" }}
//           />
//         </div>

//         {/* RIGHT SIDE — FORM (white card inside orange panel) */}
//         <div className="w-1/2 flex justify-center items-center bg-orange-500 overflow-hidden">
//           <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6" style={{ margin: 24 }}>
//             <form onSubmit={handleSubmit} noValidate>
//               <CardHeader className="p-0 mb-4 text-center">
//                 <CardTitle className="text-2xl">Sign In</CardTitle>
//                 <CardDescription className="text-gray-600">
//                   Enter your username and password to continue
//                 </CardDescription>
//               </CardHeader>

//               <CardContent className="p-0 flex flex-col gap-4">
//                 <label>
//                   <div className="mb-1 text-sm font-medium">Username</div>
//                   <Input
//                     placeholder="Username"
//                     value={username}
//                     onChange={(e) => setUsername(e.target.value)}
//                     onBlur={() => setTouched((t) => ({ ...t, username: true }))}
//                     inputSize="md"
//                     radius="md"
//                     variant="default"
//                     clearable
//                   />
//                   {errors.username && (
//                     <p className="mt-1 text-sm text-red-600">{errors.username}</p>
//                   )}
//                 </label>

//                 <label>
//                   <div className="mb-1 text-sm font-medium">Password</div>
//                   <Input
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     onBlur={() => setTouched((t) => ({ ...t, password: true }))}
//                     inputSize="md"
//                     radius="md"
//                     variant="default"
//                     password
//                     onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
//                   />
//                   {errors.password && (
//                     <p className="mt-1 text-sm text-red-600">{errors.password}</p>
//                   )}
//                 </label>

//                 {errorMsg && <p className="text-sm text-red-600">{errorMsg}</p>}

//                 <div className="flex items-center justify-between mt-2">
//                   <label className="inline-flex items-center gap-2 text-sm">
//                     <input
//                       type="checkbox"
//                       checked={remember}
//                       onChange={(e) => setRemember(e.target.checked)}
//                       className="h-4 w-4 rounded border-gray-300"
//                     />
//                     Remember me
//                   </label>

//                   <button
//                     type="button"
//                     className="text-sm underline text-orange-600"
//                     onClick={() => setShowForgot(true)}
//                   >
//                     Forgot password?
//                   </button>
//                 </div>
//               </CardContent>

//               <CardFooter className="p-0 mt-6">
//                 {/* Force orange button color so custom Button styling won't override */}
//                 <Button
//                   type="submit"
//                   size="block"
//                   loading={loading}
//                   className="w-full justify-center text-white"
//                   style={{ backgroundColor: "#FF7A00" }}
//                 >
//                   {loading ? "Signing in..." : "Sign In"}
//                 </Button>
//               </CardFooter>
//             </form>
//           </div>
//         </div>
//       </div>

//       {/* FORGOT PASSWORD MODAL */}
//       {showForgot && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           <div className="absolute inset-0 bg-black/50" onClick={() => setShowForgot(false)} />
//           <div className="relative z-10 w-full max-w-md p-6">
//             <div className="rounded-lg bg-white p-6 shadow-lg">
//               <div className="flex items-start justify-between">
//                 <h3 className="text-lg font-semibold">Reset password</h3>
//                 <button
//                   onClick={() => setShowForgot(false)}
//                   className="rounded-full p-1 hover:bg-gray-100"
//                 >
//                   <X size={18} />
//                 </button>
//               </div>
//               <p className="mt-2 text-sm text-gray-500">
//                 Enter your email or username and we’ll send password reset instructions.
//               </p>
//               <form onSubmit={handleResetRequest} className="mt-4 flex flex-col gap-3">
//                 <Input
//                   placeholder="Email or username"
//                   value={resetEmail}
//                   onChange={(e) => setResetEmail(e.target.value)}
//                   inputSize="md"
//                   radius="md"
//                   variant="default"
//                   clearable
//                 />
//                 <div className="flex justify-end gap-2">
//                   <button type="button" onClick={() => setShowForgot(false)} className="px-4 py-2 rounded-md border">
//                     Cancel
//                   </button>
//                   <Button type="submit" className="w-full justify-center text-white"
//                   style={{ backgroundColor: "#FF7A00" }}>Send reset link</Button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );  
// }
"use client";

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/api/axios";
import Input from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import bgSmall from "@/assets/images/image1 (2).png";

import {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { X } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [touched, setTouched] = useState({ phone: false, password: false });
  const [errors, setErrors] = useState<{ phone?: string; password?: string }>({});
  const [remember, setRemember] = useState<boolean>(false);
  const [showForgot, setShowForgot] = useState<boolean>(false);
  const [resetPhone, setResetPhone] = useState<string>("");
  const [secretQuestion, setSecretQuestion] = useState<string | null>(null);
  const [secretAnswer, setSecretAnswer] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");

  // Load remembered phone
  useEffect(() => {
    const saved = localStorage.getItem("rememberedPhone");
    if (saved) {
      setPhone(saved);
      setRemember(true);
    }
  }, []);

  // Validation
  const validate = () => {
    const next: { phone?: string; password?: string } = {};
    if (!phone) next.phone = "Phone is required";
    if (!password) next.password = "Password is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  useEffect(() => {
    const next: { phone?: string; password?: string } = {};
    if (touched.phone && !phone) next.phone = "Phone is required";
    if (touched.password && !password) next.password = "Password is required";
    setErrors((prev) => ({ ...prev, ...next }));
  }, [phone, password, touched.phone, touched.password]);

  // Handle login
  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setErrorMsg(null);
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await api.post("/appUsers/login", { phone, password });
      setLoading(false);

      const { accessToken, refreshToken } = res.data;

      if (remember) localStorage.setItem("rememberedPhone", phone);
      else localStorage.removeItem("rememberedPhone");

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err: any) {
      console.error(err);
      setLoading(false);
      setErrorMsg(err?.response?.data?.message ?? "Something went wrong");
    }
  };

  // Forgot password: Step 1 - get secret question
  const handleForgot = async () => {
    if (!resetPhone) {
      alert("Enter your phone number");
      return;
    }

    try {
      const res = await api.post("/appUsers/forgot/question", { phone: resetPhone });
      setSecretQuestion(res.data.question);
    } catch (err: any) {
      alert(err?.response?.data?.message ?? "User not found");
    }
  };

  // Forgot password: Step 2 - verify answer & reset
  const handleResetPassword = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!secretAnswer || !newPassword) {
      alert("Answer and new password are required");
      return;
    }

    try {
      await api.post("/appUsers/forgot/reset", {
        phone: resetPhone,
        answer: secretAnswer,
        newPassword,
      });
      alert("Password changed successfully");
      setShowForgot(false);
      setResetPhone("");
      setSecretAnswer("");
      setNewPassword("");
      setSecretQuestion(null);
    } catch (err: any) {
      alert(err?.response?.data?.message ?? "Reset failed");
    }
  };

  return (
    <>
      {/* MAIN SCREEN */}
      <div className="min-h-screen w-full flex overflow-hidden">
        {/* LEFT SIDE IMAGE */}
        <div className="w-[80%] flex justify-center items-stretch p-0 overflow-hidden">
          <img
            src={bgSmall}
            alt="Login Background"
            className="w-auto h-full object-cover"
            style={{ pointerEvents: "none", userSelect: "none" }}
          />
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="w-1/2 flex justify-center items-center bg-orange-500 overflow-hidden">
          <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6" style={{ margin: 24 }}>
            <form onSubmit={handleLogin} noValidate>
              <CardHeader className="p-0 mb-4 text-center">
                <CardTitle className="text-2xl">Sign In</CardTitle>
                <CardDescription className="text-gray-600">
                  Enter your phone and password to continue
                </CardDescription>
              </CardHeader>

              <CardContent className="p-0 flex flex-col gap-4">
                <label>
                  <div className="mb-1 text-sm font-medium">Phone</div>
                  <Input
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                    inputSize="md"
                    radius="md"
                    variant="default"
                    clearable
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </label>

                <label>
                  <div className="mb-1 text-sm font-medium">Password</div>
                  <Input
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                    inputSize="md"
                    radius="md"
                    variant="default"
                    password
                  />
                  {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                </label>

                {errorMsg && <p className="text-sm text-red-600">{errorMsg}</p>}

                <div className="flex items-center justify-between mt-2">
                  <label className="inline-flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    Remember me
                  </label>

                  <button
                    type="button"
                    className="text-sm underline text-orange-600"
                    onClick={() => setShowForgot(true)}
                  >
                    Forgot password?
                  </button>
                </div>
              </CardContent>

              <CardFooter className="p-0 mt-6">
                <Button
                  type="submit"
                  size="block"
                  loading={loading}
                  className="w-full justify-center text-white"
                  style={{ backgroundColor: "#FF7A00" }}
                >
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </CardFooter>
            </form>
          </div>
        </div>
      </div>

      {/* FORGOT PASSWORD MODAL */}
      {showForgot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowForgot(false)} />
          <div className="relative z-10 w-full max-w-md p-6">
            <div className="rounded-lg bg-white p-6 shadow-lg">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold">Reset password</h3>
                <button
                  onClick={() => setShowForgot(false)}
                  className="rounded-full p-1 hover:bg-gray-100"
                >
                  <X size={18} />
                </button>
              </div>

              {!secretQuestion ? (
                <>
                  <p className="mt-2 text-sm text-gray-500">
                    Enter your phone to get the secret question.
                  </p>
                  <Input
                    placeholder="Phone"
                    value={resetPhone}
                    onChange={(e) => setResetPhone(e.target.value)}
                  />
                  <div className="flex justify-end mt-3">
                    <Button onClick={handleForgot} style={{ backgroundColor: "#FF7A00" }}>
                      Get Question
                    </Button>
                  </div>
                </>
              ) : (
                <form onSubmit={handleResetPassword} className="mt-4 flex flex-col gap-3">
                  <p className="text-sm font-medium">Question: {secretQuestion}</p>
                  <Input
                    placeholder="Answer"
                    value={secretAnswer}
                    onChange={(e) => setSecretAnswer(e.target.value)}
                  />
                  <Input
                    placeholder="New Password"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setShowForgot(false)} className="px-4 py-2 rounded-md border">
                      Cancel
                    </button>
                    <Button type="submit" style={{ backgroundColor: "#FF7A00" }}>
                      Reset Password
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}


// "use client";

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "@/api/axios";
// import Input from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import bgSmall from "@/assets/images/image1 (2).png";
// import {
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
//   CardFooter,
// } from "@/components/ui/card";

// export default function AdminLogin() {
//   const navigate = useNavigate();

//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);
//   const [remember, setRemember] = useState(false);

//   // Load remembered phone
//   useEffect(() => {
//     const saved = localStorage.getItem("adminRememberedPhone");
//     if (saved) {
//       setPhone(saved);
//       setRemember(true);
//     }
//   }, []);

//   const handleLogin = async (e?: React.FormEvent) => {
//     e?.preventDefault();
//     setErrorMsg(null);

//     if (!phone || !password) {
//       setErrorMsg("Phone and password are required");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await api.post("/appUsers/login", { phone, password });
//       setLoading(false);

//       const {
//         accessToken,
//         refreshToken,
//         role,
//         appUserId,
//         name,
//       } = res.data;

//       // ❌ Block citizens
//       if (!role) {
//         setErrorMsg("Access denied. Admin login only.");
//         return;
//       }

//       // Remember phone
//       if (remember) {
//         localStorage.setItem("adminRememberedPhone", phone);
//       } else {
//         localStorage.removeItem("adminRememberedPhone");
//       }

//       // Store auth data
//       localStorage.setItem("accessToken", accessToken);
//       localStorage.setItem("refreshToken", refreshToken);
//       localStorage.setItem("role", role);
//       localStorage.setItem("appUserId", appUserId);
//       localStorage.setItem("name", name);

//       // 🔀 Role-based redirect
//       if (role === "superadmin") {
//         navigate("/superadmin/dashboard");
//       } else if (role === "admin") {
//         navigate("/admin/dashboard");
//       }

//     } catch (err: any) {
//       console.error(err);
//       setLoading(false);
//       setErrorMsg(err?.response?.data?.message ?? "Invalid credentials");
//     }
//   };

//   return (
//     <div className="min-h-screen w-full flex overflow-hidden">
//       {/* LEFT IMAGE */}
//       <div className="w-[70%] flex items-center justify-center overflow-hidden">
//         <img
//           src={bgSmall}
//           alt="Admin Login"
//           className="h-full w-auto object-cover"
//         />
//       </div>

//       {/* RIGHT FORM */}
//       <div className="w-[30%] flex items-center justify-center bg-orange-500">
//         <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-6">
//           <form onSubmit={handleLogin}>
//             <CardHeader className="text-center">
//               <CardTitle className="text-2xl">Admin Panel Login</CardTitle>
//               <CardDescription>
//                 Only Admin & Super Admin are allowed
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="flex flex-col gap-4">
//               <Input
//                 placeholder="Phone Number"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//               />

//               <Input
//                 placeholder="Password"
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />

//               {errorMsg && (
//                 <p className="text-sm text-red-600 text-center">{errorMsg}</p>
//               )}

//               <label className="flex items-center gap-2 text-sm">
//                 <input
//                   type="checkbox"
//                   checked={remember}
//                   onChange={(e) => setRemember(e.target.checked)}
//                 />
//                 Remember me
//               </label>
//             </CardContent>

//             <CardFooter>
//               <Button
//                 type="submit"
//                 loading={loading}
//                 className="w-full text-white"
//                 style={{ backgroundColor: "#FF7A00" }}
//               >
//                 {loading ? "Signing in..." : "Login"}
//               </Button>
//             </CardFooter>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "@/api/axios";
// import Input from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import bgSmall from "@/assets/images/image1 (2).png";
// import {
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent,
//   CardFooter,
// } from "@/components/ui/card";

// export default function AdminLogin() {
//   const navigate = useNavigate();

//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);
//   const [remember, setRemember] = useState(false);

//   // Load remembered phone
//   useEffect(() => {
//     const saved = localStorage.getItem("adminRememberedPhone");
//     if (saved) {
//       setPhone(saved);
//       setRemember(true);
//     }
//   }, []);

//   const handleLogin = async (e?: React.FormEvent) => {
//     e?.preventDefault();
//     setErrorMsg(null);
//     setLoading(true);

//     if (!phone || !password) {
//       setErrorMsg("Phone and password are required");
//       setLoading(false);
//       return;
//     }

//     try {
//       console.log("Sending login request:", { phone, password });

//       const res = await api.post("http://localhost:4000/api/appUsers/login", { phone, password });
//       console.log("API response:", res.data);

//       const { accessToken, refreshToken, role, appUserId, name } = res.data;

//       // Check if backend returned role
//       if (!role) {
//         console.warn("No role returned from API");
//         setErrorMsg("Access denied. Admin login only.");
//         setLoading(false);
//         return;
//       }

//       // Store tokens and user info
//       localStorage.setItem("accessToken", accessToken);
//       localStorage.setItem("refreshToken", refreshToken);
//       localStorage.setItem("role", role);
//       localStorage.setItem("appUserId", appUserId);
//       localStorage.setItem("name", name);

//       // Remember phone
//       if (remember) {
//         localStorage.setItem("adminRememberedPhone", phone);
//       } else {
//         localStorage.removeItem("adminRememberedPhone");
//       }

//       console.log("Stored tokens and role in localStorage");

//       // Role-based navigation
//       if (role === "superadmin") {
//         console.log("Navigating to /superadmin/dashboard");
//         navigate("/superadmin/dashboard");
//       } else if (role === "admin") {
//         console.log("Navigating to /admin/dashboard");
//         navigate("/admin/dashboard");
//       } else {
//         console.warn("Unknown role:", role);
//         setErrorMsg("Access denied. Unknown role.");
//       }

//     } catch (err: any) {
//       console.error("Login error:", err);

//       if (err.response) {
//         console.log("Error response data:", err.response.data);
//         setErrorMsg(err.response.data?.message || "Invalid credentials");
//       } else {
//         setErrorMsg("Network or server error. Try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen w-full flex overflow-hidden">
//       {/* LEFT IMAGE */}
//       <div className="w-[70%] flex items-center justify-center overflow-hidden">
//         <img
//           src={bgSmall}
//           alt="Admin Login"
//           className="h-full w-auto object-cover"
//         />
//       </div>

//       {/* RIGHT FORM */}
//       <div className="w-[30%] flex items-center justify-center bg-orange-500">
//         <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-6">
//           <form onSubmit={handleLogin}>
//             <CardHeader className="text-center">
//               <CardTitle className="text-2xl">Admin Panel Login</CardTitle>
//               <CardDescription>
//                 Only Admin & Super Admin are allowed
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="flex flex-col gap-4">
//               <Input
//                 placeholder="Phone Number"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//               />

//               <Input
//                 placeholder="Password"
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />

//               {errorMsg && (
//                 <p className="text-sm text-red-600 text-center">{errorMsg}</p>
//               )}

//               <label className="flex items-center gap-2 text-sm">
//                 <input
//                   type="checkbox"
//                   checked={remember}
//                   onChange={(e) => setRemember(e.target.checked)}
//                 />
//                 Remember me
//               </label>
//             </CardContent>

//             <CardFooter>
//               <Button
//                 type="submit"
//                 loading={loading}
//                 className="w-full text-white"
//                 style={{ backgroundColor: "#FF7A00" }}
//               >
//                 {loading ? "Signing in..." : "Login"}
//               </Button>
//             </CardFooter>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
