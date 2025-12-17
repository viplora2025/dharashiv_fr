// // src/api/axios.ts
// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:4000/api", // adjust if needed
//   headers: { "Content-Type": "application/json" },
//   withCredentials: false, // set true if you switch to HttpOnly cookie refresh
// });

// export default api;
// src/api/axios.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

export default api;
