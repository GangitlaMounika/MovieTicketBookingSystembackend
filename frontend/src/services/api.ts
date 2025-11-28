import axios from "axios";

// ⚠️ Change port if your backend uses something else
const API = axios.create({
  baseURL: "http://localhost:2324",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
