import axios from "axios";
import type { Taluka } from "@/types";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4000", // remove /api/taluka
  headers: { "Content-Type": "application/json" },
});


export const talukaApi = {
  getAll: async (): Promise<Taluka[]> => {
    const res = await API.get("http://localhost:4000/api/talukas/get-all"); // full backend route
    return res.data.data;
  },

  create: async (payload: { en: string; mr: string }): Promise<Taluka> => {
    const res = await API.post("http://localhost:4000/api/talukas/create", { name: payload });
    return res.data.data;
  },

  update: async (id: string, payload: { en: string; mr: string }): Promise<Taluka> => {
    const res = await API.put(`http://localhost:4000/api/talukas/update/${id}`, { name: payload });
    return res.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await API.delete(`http://localhost:4000/api/talukas/delete/${id}`);
  },

  resetCounter: async (): Promise<void> => {
    await API.put("http://localhost:4000/api/talukas/reset-counter");
  },
};


// lib/talukaApi.ts (example)
// import axios from "axios";
// const api = axios.create({ baseURL: "http://localhost:4000/api/talukas" });

// export const talukaApi = {
//   getAll: async () => (await api.get("/get-all")).data,
//   create: async (payload: { en: string; mr: string }) => (await api.post("/create", payload)).data,
//   update: async (id: string, payload: { en: string; mr: string }) => (await api.put(`/update/${id}`, payload)).data,
//   delete: async (id: string) => (await api.delete(`/delete/${id}`)).data,
//   resetCounter: async () => (await api.post("/reset-counter")).data,
// };
