import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

api.interceptors.request.use((config) => {
  const adminData = localStorage.getItem("admin");

  if (adminData) {
    try {
      const admin = JSON.parse(adminData);
      if (admin?.token) {
        config.headers.Authorization = `Bearer ${admin.token}`;
      }
    } catch (err) {
      console.warn("Invalid admin JSON — clearing");
      localStorage.removeItem("admin");
    }
  }

  return config;
});

export default api;
