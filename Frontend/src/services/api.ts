/// <reference types="vite/client" />
import axios from 'axios';
import type { AxiosError } from 'axios';

const MAX_GET_RETRIES = 2;

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const getRetryDelay = (error: AxiosError, attempt: number): number => {
  const retryAfterHeader = error?.response?.headers?.['retry-after'];
  const retryAfterSeconds = Number(retryAfterHeader);
  if (!Number.isNaN(retryAfterSeconds) && retryAfterSeconds > 0) {
    return retryAfterSeconds * 1000;
  }

  return Math.min(2000 * attempt, 5000);
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
});

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiry globally
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config || {};
    const method = (config.method || '').toLowerCase();
    const status = error.response?.status;
    const transientStatus = status === 429 || status === 503 || status === 504;
    const networkError = !status;

    if (method === 'get' && (transientStatus || networkError)) {
      config.__retryCount = config.__retryCount || 0;

      if (config.__retryCount < MAX_GET_RETRIES) {
        config.__retryCount += 1;
        await sleep(getRetryDelay(error, config.__retryCount));
        return api.request(config);
      }
    }

    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login'; // redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;