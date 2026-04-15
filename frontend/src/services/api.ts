import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
};

export const potencialesApi = {
  listar: (filtros?: Record<string, string>) =>
    api.get('/potenciales', { params: filtros }),
  obtener: (id: string) => api.get(`/potenciales/${id}`),
  crear: (data: any) => api.post('/potenciales', data),
};

export const gestionsApi = {
  listar: (potencialId: string) =>
    api.get(`/gestiones/potencial/${potencialId}`),
  crear: (data: any) => api.post('/gestiones', data),
};

export default api;