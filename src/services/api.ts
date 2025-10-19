import axios from 'axios';

// Node.js API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    // NO withCredentials for token-based authentication
    // We use Bearer tokens in Authorization header, not cookies
});

// Add Bearer token to requests if it exists
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle authentication errors and extract data from Node.js response structure
api.interceptors.response.use(
    (response) => {
        // Node.js API wraps data in { success: true, data: {...} }
        // Extract the actual data for easier handling
        if (response.data && response.data.success && response.data.data) {
            return { ...response, data: response.data.data };
        }
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
