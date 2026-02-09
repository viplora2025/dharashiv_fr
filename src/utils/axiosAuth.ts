import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  // First check for standalone token (used by most pages)
  const standaloneToken = localStorage.getItem("token");

  if (standaloneToken) {
    config.headers.Authorization = `Bearer ${standaloneToken}`;
    return config;
  }

  // Fallback: check for token inside admin object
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
