import axios from 'axios';

/**
 * Axios Instance Configuration
 * This instance is configured with a base URL and interceptors to handle
 * authentication tokens and global error handling.
 */

// Define the base URL for the API
// In a production environment, this should be moved to a .env file (e.g., import.meta.env.VITE_API_BASE_URL)
const BASE_URL = 'http://localhost:3000'; 

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

/**
 * Request Interceptor
 * Automatically binds the token from localStorage to the Authorization header
 * for every outgoing request.
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('token');
    
    if (token) {
      // Bind token to the Authorization header
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    // Handle request error
    console.error('[Request Error]:', error);
    return Promise.reject(error);
  }
);

export default axiosInstance;
