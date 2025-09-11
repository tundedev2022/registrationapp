import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:4000/",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// import axios from "axios";

// const baseURL = import.meta.env.VITE_API_URL;

// console.log("🔍 Loaded API baseURL:", baseURL); // debug

// export const API = axios.create({
//   baseURL,
//   withCredentials: true,
// });

// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });


