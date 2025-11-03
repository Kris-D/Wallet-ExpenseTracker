import axios from "axios";

export const BACKEND_URL = process.env.EXPO_PUBLIC_API_URL;

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const responseBody = (response) => response.data;

const requests = {
  get: (url) => api.get(url).then(responseBody),
  post: (url, body) => api.post(url, body).then(responseBody),
  postwithformdata: (url, body) => api.post(url, body).then(responseBody),
  put: (url, body) => api.put(url, body).then(responseBody),
  patch: (url, body) => api.patch(url, body).then(responseBody),
  patchwithformdata: (url, body) => api.patch(url, body).then(responseBody),
  delete: (url) => api.delete(url).then(responseBody),
};

const transactions = {
  getTransactions: (userId) => requests.get(`/transactions/${userId}`),
  getTransactionsSummary: (userId) =>
    requests.get(`/transactions/summary/${userId}`),
  deleteTransaction: (id) => requests.delete(`/transactions/${id}`),
  createTransaction: (transactionData) => requests.post("/transactions", transactionData),
};

const agent = {
  transactions,
};

export default agent;
