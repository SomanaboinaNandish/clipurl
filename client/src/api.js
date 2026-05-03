import axios from 'axios';

// In a real local environment, we might want to discover the backend IP.
// For now, we'll assume it's on port 5000 of the same host.
const API_BASE = `http://${window.location.hostname}:5000/api`;

const api = axios.create({
    baseURL: API_BASE,
});

export const createSnippet = (data) => api.post('/snippet', data);
export const getSnippet = (id) => api.get(`/snippet/${id}`);
export const verifySnippet = (id, password) => api.post(`/snippet/${id}/verify`, { password });
export const getInfo = () => api.get('/info');

export default api;
