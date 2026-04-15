import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: `${API_BASE_URL}/api/v1`,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor - attach auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('userToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - handle common errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            const message = error.response?.data?.message || '';
            if (message.includes('expired') || message.includes('Invalid token')) {
                localStorage.removeItem('userToken');
                localStorage.removeItem('role');
            }
        }
        return Promise.reject(error);
    }
);

// Helper to extract error message safely
export const getErrorMessage = (err) => {
    return err?.response?.data?.message || err?.message || 'Something went wrong';
};

export default api;
