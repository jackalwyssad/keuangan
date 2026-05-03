import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Attach token to every request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("spendly_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── AUTH ──────────────────────────────────────────────────────────────────
export const authAPI = {
  login: (data) => axiosInstance.post("/login", data),
  register: (data) => axiosInstance.post("/register", data),
  logout: () => axiosInstance.post("/logout"),
  profile: () => axiosInstance.get("/profile"),
  updateProfile: (formData) =>
    axiosInstance.post("/profile", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

// ─── TRANSACTIONS ──────────────────────────────────────────────────────────
export const transactionAPI = {
  getAll: (params) => axiosInstance.get("/transactions", { params }),
  getSummary: (params) => axiosInstance.get("/transactions/summary", { params }),
  getAnalysis: (params) => axiosInstance.get("/transactions/analysis", { params }),
  create: (data) => axiosInstance.post("/transactions", data),
  update: (id, data) => axiosInstance.post(`/transactions/${id}`, data),
  delete: (id) => axiosInstance.delete(`/transactions/${id}`),
};

// ─── SAVING TARGETS ────────────────────────────────────────────────────────
export const savingAPI = {
  getAll: () => axiosInstance.get("/saving-targets"),
  create: (data) => axiosInstance.post("/saving-targets", data),
  update: (id, data) => axiosInstance.put(`/saving-targets/${id}`, data),
  delete: (id) => axiosInstance.delete(`/saving-targets/${id}`),
};

// ─── SCHEDULES ─────────────────────────────────────────────────────────────
export const scheduleAPI = {
  getAll: () => axiosInstance.get("/schedules"),
  create: (data) => axiosInstance.post("/schedules", data),
  update: (id, data) => axiosInstance.put(`/schedules/${id}`, data),
  delete: (id) => axiosInstance.delete(`/schedules/${id}`),
};

// ─── CATEGORIES ────────────────────────────────────────────────────────────
export const categoryAPI = {
  getAll: () => axiosInstance.get("/categories"),
};

export default axiosInstance;
