// // // // // // import type { Complaint } from "../types";
// // // // // // const KEY = "shivsena_complaints_v1";

// // // // // // function readAll(): Complaint[] {
// // // // // //   const raw = localStorage.getItem(KEY);
// // // // // //   if (!raw) return [];
// // // // // //   try { return JSON.parse(raw) as Complaint[]; } catch { return []; }
// // // // // // }
// // // // // // function saveAll(list: Complaint[]) {
// // // // // //   localStorage.setItem(KEY, JSON.stringify(list));
// // // // // // }

// // // // // // export const api = {
// // // // // //   listComplaints: async (): Promise<Complaint[]> => {
// // // // // //     await delay(200);
// // // // // //     return readAll().sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
// // // // // //   },

// // // // // //   createComplaint: async (payload: Omit<Complaint, "id" | "createdAt" | "status">) => {
// // // // // //     await delay(250);
// // // // // //     const list = readAll();
// // // // // //     const item: Complaint = {
// // // // // //       ...payload,
// // // // // //       id: cryptoRandomId(),
// // // // // //       createdAt: new Date().toISOString(),
// // // // // //       status: "open"
// // // // // //     };
// // // // // //     list.push(item);
// // // // // //     saveAll(list);
// // // // // //     return item;
// // // // // //   },

// // // // // //   updateComplaint: async (id: string, patch: Partial<Complaint>) => {
// // // // // //     await delay(200);
// // // // // //     const list = readAll();
// // // // // //     const i = list.findIndex(c => c.id === id);
// // // // // //     if (i === -1) throw new Error("Not found");
// // // // // //     list[i] = { ...list[i], ...patch };
// // // // // //     saveAll(list);
// // // // // //     return list[i];
// // // // // //   },

// // // // // //   getComplaint: async (id: string) => {
// // // // // //     await delay(150);
// // // // // //     const list = readAll();
// // // // // //     return list.find(x => x.id === id) || null;
// // // // // //   },

// // // // // //   // simple admin auth (mock)
// // // // // //   adminLogin: async (username: string, password: string) => {
// // // // // //     await delay(200);
// // // // // //     // In dev demo, accept username: admin pass: admin123
// // // // // //     if (username === "admin" && password === "admin123") return { token: "mock-token", username: "admin" };
// // // // // //     throw new Error("Invalid credentials");
// // // // // //   }
// // // // // // };

// // // // // // function delay(ms=200){ return new Promise(res => setTimeout(res, ms)); }
// // // // // // function cryptoRandomId(){ return Math.random().toString(36).slice(2, 9); }



// // // // // import type { Complaint } from "../types";

// // // // // const KEY = "shivsena_complaints_v1";

// // // // // function readAll(): Complaint[] {
// // // // //   const raw = localStorage.getItem(KEY);
// // // // //   if (!raw) return [];
// // // // //   try {
// // // // //     return JSON.parse(raw) as Complaint[];
// // // // //   } catch {
// // // // //     return [];
// // // // //   }
// // // // // }

// // // // // function saveAll(list: Complaint[]): void {
// // // // //   localStorage.setItem(KEY, JSON.stringify(list));
// // // // // }

// // // // // function delay(ms = 200) {
// // // // //   return new Promise<void>(res => setTimeout(res, ms));
// // // // // }

// // // // // function cryptoRandomId(): string {
// // // // //   return Math.random().toString(36).slice(2, 9);
// // // // // }

// // // // // export const api = {
// // // // //   listComplaints: async (): Promise<Complaint[]> => {
// // // // //     await delay(200);
// // // // //     return readAll().sort(
// // // // //       (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
// // // // //     );
// // // // //   },

// // // // //   createComplaint: async (
// // // // //     payload: Omit<Complaint, "id" | "createdAt" | "status">
// // // // //   ): Promise<Complaint> => {
// // // // //     await delay(250);
// // // // //     const list = readAll();
// // // // //     const item: Complaint = {
// // // // //       ...payload,
// // // // //       id: cryptoRandomId(),
// // // // //       createdAt: new Date().toISOString(),
// // // // //       status: "open",
// // // // //     };
// // // // //     list.push(item);
// // // // //     saveAll(list);
// // // // //     return item;
// // // // //   },

// // // // //   updateComplaint: async (
// // // // //     id: string,
// // // // //     patch: Partial<Complaint>
// // // // //   ): Promise<Complaint> => {
// // // // //     await delay(200);
// // // // //     const list = readAll();
// // // // //     const index = list.findIndex(c => c.id === id);
// // // // //     if (index === -1) throw new Error("Complaint not found");
// // // // //     list[index] = { ...list[index], ...patch };
// // // // //     saveAll(list);
// // // // //     return list[index];
// // // // //   },

// // // // //   getComplaint: async (id: string): Promise<Complaint | null> => {
// // // // //     await delay(150);
// // // // //     const list = readAll();
// // // // //     return list.find(c => c.id === id) || null;
// // // // //   },

// // // // //   adminLogin: async (
// // // // //     username: string,
// // // // //     password: string
// // // // //   ): Promise<{ token: string; username: string }> => {
// // // // //     await delay(200);
// // // // //     if (username === "admin" && password === "admin123") {
// // // // //       return { token: "mock-token", username: "admin" };
// // // // //     }
// // // // //     throw new Error("Invalid credentials");
// // // // //   },
// // // // // };


// // // // import type { Taluka } from "@/types";

// // // // const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

// // // // export const talukaApi = {
// // // //   getAll: async (): Promise<Taluka[]> => {
// // // //     const res = await fetch(`${API_BASE}/api/taluka/get-all`);
// // // //     const json = await res.json();
// // // //     if (!res.ok) throw new Error(json.message || "Failed to fetch");
// // // //     return json.data as Taluka[];
// // // //   },

// // // //   create: async (payload: { name: { en: string; mr: string } }) => {
// // // //     const res = await fetch(`${API_BASE}/api/taluka/create`, {
// // // //       method: "POST",
// // // //       headers: { "Content-Type": "application/json" },
// // // //       body: JSON.stringify(payload),
// // // //     });
// // // //     const json = await res.json();
// // // //     if (!res.ok) throw new Error(json.message || "Create failed");
// // // //     return json.data as Taluka;
// // // //   },

// // // //   update: async (talukaId: string, payload: { name: { en: string; mr: string } }) => {
// // // //     const res = await fetch(`${API_BASE}/api/taluka/update/${encodeURIComponent(talukaId)}`, {
// // // //       method: "PUT",
// // // //       headers: { "Content-Type": "application/json" },
// // // //       body: JSON.stringify(payload),
// // // //     });
// // // //     const json = await res.json();
// // // //     if (!res.ok) throw new Error(json.message || "Update failed");
// // // //     return json.data as Taluka;
// // // //   },

// // // //   delete: async (talukaId: string) => {
// // // //     const res = await fetch(`${API_BASE}/api/taluka/delete/${encodeURIComponent(talukaId)}`, {
// // // //       method: "DELETE",
// // // //     });
// // // //     const json = await res.json();
// // // //     if (!res.ok) throw new Error(json.message || "Delete failed");
// // // //     return json;
// // // //   },

// // // //   resetCounter: async () => {
// // // //     const res = await fetch(`${API_BASE}/api/taluka/reset-counter`, { method: "PUT" });
// // // //     const json = await res.json();
// // // //     if (!res.ok) throw new Error(json.message || "Reset failed");
// // // //     return json;
// // // //   },
// // // // };


// // // // Complaints API
// // // import type { Complaint } from "@/types";

// // // const KEY = "shivsena_complaints_v1";

// // // function readAll(): Complaint[] {
// // //   const raw = localStorage.getItem(KEY);
// // //   if (!raw) return [];
// // //   try { return JSON.parse(raw) as Complaint[]; } catch { return []; }
// // // }

// // // function saveAll(list: Complaint[]) {
// // //   localStorage.setItem(KEY, JSON.stringify(list));
// // // }

// // // function delay(ms = 200) {
// // //   return new Promise<void>(res => setTimeout(res, ms));
// // // }

// // // function cryptoRandomId(): string {
// // //   return Math.random().toString(36).slice(2, 9);
// // // }

// // // export const api = {
// // //   listComplaints: async (): Promise<Complaint[]> => {
// // //     await delay();
// // //     return readAll().sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
// // //   },
// // //   createComplaint: async (payload: Omit<Complaint, "id" | "createdAt" | "status">) => {
// // //     await delay();
// // //     const list = readAll();
// // //     const item: Complaint = { ...payload, id: cryptoRandomId(), createdAt: new Date().toISOString(), status: "open" };
// // //     list.push(item);
// // //     saveAll(list);
// // //     return item;
// // //   },
// // //   updateComplaint: async (id: string, patch: Partial<Complaint>) => {
// // //     await delay();
// // //     const list = readAll();
// // //     const i = list.findIndex(c => c.id === id);
// // //     if (i === -1) throw new Error("Not found");
// // //     list[i] = { ...list[i], ...patch };
// // //     saveAll(list);
// // //     return list[i];
// // //   },
// // //   getComplaint: async (id: string) => {
// // //     await delay();
// // //     const list = readAll();
// // //     return list.find(x => x.id === id) || null;
// // //   },
// // //   adminLogin: async (username: string, password: string) => {
// // //     await delay();
// // //     if (username === "admin" && password === "admin123") return { token: "mock-token", username: "admin" };
// // //     throw new Error("Invalid credentials");
// // //   }
// // // };

// // // // Taluka API

// // // src/lib/api.ts
// // import axios from "axios";

// // const API_URL = "http://localhost:4000";

// // export const api = axios.create({
// //   baseURL: API_URL,
// // });

// // // Add token automatically if stored
// // api.interceptors.request.use((config) => {
// //   const token = localStorage.getItem("accessToken");
// //   if (token && config.headers) {
// //     config.headers.Authorization = `Bearer ${token}`;
// //   }
// //   return config;
// // });

// // // Complaint-related API
// // export const complaintApi = {
// //   listComplaints: async () => {
// //     const res = await api.get("/api/complaints");
// //     return res.data;
// //   },
// //   trackComplaint: async (id: string) => {
// //     const res = await api.get(`/api/complaints/track/${id}`);
// //     return res.data;
// //   },
// // };

// import axios from "axios";
// import type { Complaint } from "@/types";

// // Base axios instance
// const api = axios.create({
//   baseURL: "http://localhost:4000", // change if your backend runs elsewhere
// });

// // Attach token automatically
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("accessToken");
//   if (token && config.headers) {
//     config.headers["Authorization"] = `Bearer ${token}`;
//   }
//   return config;
// });

// // Complaint API
// export const complaintApi = {
//   listComplaints: async (): Promise<Complaint[]> => {
//     const res = await api.get("/api/complaints");
//     return res.data;
//   },

//   getComplaint: async (id: string): Promise<Complaint> => {
//     const res = await api.get(`/api/complaints/track/${id}`);
//     return res.data;
//   },
// };

// src/lib/api.ts
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
