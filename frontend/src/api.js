import axios from 'axios';

const API = axios.create({
  baseURL: 'https://promptsx-1-a8sk.onrender.com/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const api = {
  // Auth
  login: (body) => API.post('/auth/login', body).then((r) => r.data),
  signup: (body) => API.post('/auth/register', body).then((r) => r.data),
  getMe: () => API.get('/auth/me').then((r) => r.data),

  // Prompts
  getPrompts: (params = {}) => API.get('/prompts', { params }).then((r) => r.data),
  getTrendingPrompts: () => API.get('/prompts/trending').then((r) => r.data),
  getPrompt: (id) => API.get(`/prompts/${id}`).then((r) => r.data),
  createPrompt: (body) => API.post('/prompts', body).then((r) => r.data),
  deletePrompt: (id) => API.delete(`/prompts/${id}`).then((r) => r.data),
  likePrompt: (id) => API.post(`/prompts/${id}/like`).then((r) => r.data),

  // Users
  getUserProfile: (userId) => API.get(`/users/${userId}`).then((r) => r.data),
  getUserPrompts: (userId) => API.get(`/users/${userId}/prompts`).then((r) => r.data),

  // Comments
  getComments: (promptId) => API.get(`/prompts/${promptId}/comments`).then((r) => r.data),
  addComment: (promptId, body) => API.post(`/prompts/${promptId}/comments`, body).then((r) => r.data),
};
