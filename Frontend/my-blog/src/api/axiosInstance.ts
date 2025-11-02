import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (err) => Promise.reject(err));

// Basic response interceptor to show 401 redirect (optional)
api.interceptors.response.use(res => res, async (error) => {
  // If 401, remove token and redirect to login
  if (error.response?.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }
  return Promise.reject(error);
});

export default api;
