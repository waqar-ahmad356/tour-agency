import axios from 'axios';

let accessToken: string | null = null;
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  
  failedQueue = [];
};

const api = axios.create({
  baseURL: process.env.NODE_ENV === 'production' ? 'https://tour-agency-full.vercel.app' : '',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for cookies
});

// Request interceptor to add access token
api.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - simplified without automatic refresh
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and let the app handle logout
      accessToken = null;
    }
    return Promise.reject(error);
  }
);

// Function to set access token
export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

// Function to get access token
export const getAccessToken = () => accessToken;

export default api;
