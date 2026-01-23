export interface ApiError {
  status: number;
  message: string;
  details?: unknown;
}

import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

http.interceptors.response.use(
  (response) => response,  // pass through successful responses
  (error) => {
    const apiError: ApiError = {
      status: error.response?.status ?? 0,
      message:
        error.response?.data?.message ??
        error.message ??
        "Unexpected error",
      details: error.response?.data,
    };

    return Promise.reject(apiError);
  }
);

export default http;