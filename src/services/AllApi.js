// src/services/AllApi.js
import baseUrl from "./Baseurl";
import axios from "axios";

/**
 * Axios instance for the API
 * - baseUrl should be something like 'http://localhost:4000' from your Baseurl module
 * - this instance will prefix /api in the methods below, but you can change that easily
 */
const api = axios.create({
  baseURL: `${baseUrl}/api`,
  headers: {
    "Content-Type": "application/json",
  },
  // withCredentials: false, // set true if you switch to cookie-based auth
});

// Request interceptor to attach token from localStorage (if present)
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {
    // ignore
  }
  return config;
});

/* ---------------------
   AUTH
   --------------------- */
export const register = async (payload) => {
  const res = await api.post("/auth/register", payload);
  return res.data;
};

export const login = async (payload) => {
  // Example payload: { email, password }
  const res = await api.post("/auth/login", payload);
  return res.data;
};

export const me = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};

/* ---------------------
   ACCOUNTS
//    --------------------- */
export const createAccount = async (payload) => {
  const res = await api.post("/accounts", payload);
  return res.data;
};

export const listAccounts = async () => {
  const res = await api.get("/accounts");
  return res.data;
};

export const getAccount = async (id) => {
  const res = await api.get(`/accounts/${id}`);
  return res.data;
};

export const deleteAccount = async (id) => {
  const res = await api.delete(`/accounts/${id}`);
  return res.data;
};

/* ---------------------
   TRANSACTIONS
   --------------------- */
export const createTransaction = async (payload) => {
  const res = await api.post("/transactions", payload);
  return res.data;
};

export const listTransactions = async (params = {}) => {
  // params can include pagination, filters, e.g. { page:1, limit:20, accountId, from, to }
  const res = await api.get("/transactions", { params });
  return res.data;
};

export const getTransaction = async (id) => {
  const res = await api.get(`/transactions/${id}`);
  return res.data;
};

export const deleteTransaction = async (id) => {
  const res = await api.delete(`/transactions/${id}`);
  return res.data;
};

/* ---------------------
   BUDGETS
   --------------------- */
export const createBudget = async (payload) => {
  const res = await api.post("/budgets", payload);
  return res.data;
};

export const listBudgets = async () => {
  const res = await api.get("/budgets");
  return res.data;
};

export const getBudgetProgress = async (id) => {
  const res = await api.get(`/budgets/${id}/progress`);
  return res.data;
};

/* ---------------------
   INSIGHTS
   --------------------- */
export const monthlyCategory = async (params = {}) => {
  // optional params: month, year, accountId, etc.
  const res = await api.get("/insights/monthly-category", { params });
  return res.data;
};

export const summary = async (params = {}) => {
  const res = await api.get("/insights/summary", { params });
  return res.data;
};

/* ---------------------
   Helper: clear auth (optional)
   --------------------- */
export const clearAuth = () => {
  localStorage.removeItem("token");
};

