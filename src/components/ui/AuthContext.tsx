// // src/components/ui/AuthContext.tsx
// import React, { createContext, useContext, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// /* -------- Roles -------- */
// export type UserRole =
//   | "manager"
//   | "incharge"
//   | "admin"
//   | "superadmin"
//   | "hr"
//   | "finance"
//   | "warehouse"
//   | "supervisor"
//   | "staff"
//   | string;

// export interface User {
//   id: string;
//   username: string;
//   role: UserRole;
//   name: string;
//   email?: string;
//   phone?: string;
//   avatar?: string;
// }

// interface AuthContextType {
//   user: User | null;
//   login: (username: string, password: string) => Promise<boolean>;
//   logout: () => void;
//   isAuthenticated: boolean;
//   loading: boolean; // new
// }

// /* -------- Demo Users -------- */
// const USERS: Array<User & { password: string }> = [
//   { id: "4", username: "admin1", password: "admin123", role: "admin", name: "Alice Admin" },
//   { id: "5", username: "admin2", password: "admin123", role: "admin", name: "Bob Admin" },
//   { id: "1", username: "manager1", password: "manager123", role: "manager", name: "John Manager" },
//   { id: "11", username: "staff1", password: "user123", role: "staff", name: "General User" },
// ];

// /* -------- Context -------- */
// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// /* -------- Provider -------- */
// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   // Load user from localStorage
//   useEffect(() => {
//     const data = localStorage.getItem("user");
//     if (data) setUser(JSON.parse(data));
//     setLoading(false);
//   }, []);

//   const login = async (username: string, password: string): Promise<boolean> => {
//     await new Promise((res) => setTimeout(res, 500));
//     const found = USERS.find((u) => u.username === username && u.password === password);
//     if (found) {
//       const { password: _, ...safeUser } = found;
//       setUser(safeUser);
//       localStorage.setItem("user", JSON.stringify(safeUser));
//       navigate("/dashboard"); // redirect after login
//       return true;
//     }
//     return false;
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//     navigate("/login");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// /* -------- Hook -------- */
// export const useAuth = () => {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
//   return ctx;
// };
