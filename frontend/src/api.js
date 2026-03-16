const BASE_URL = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

const request = async (endpoint, options = {}) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: getHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
};

export const api = {
  // Auth
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  signup: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  getMe: () => request('/auth/me'),

  // Prompts
  getPrompts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/prompts${query ? `?${query}` : ''}`);
  },
  getTrendingPrompts: () => request('/prompts/trending'),
  getPrompt: (id) => request(`/prompts/${id}`),
  createPrompt: (body) => request('/prompts', { method: 'POST', body: JSON.stringify(body) }),
  deletePrompt: (id) => request(`/prompts/${id}`, { method: 'DELETE' }),
  likePrompt: (id) => request(`/prompts/${id}/like`, { method: 'POST' }),

  // Users
  getUserProfile: (userId) => request(`/users/${userId}`),
  getUserPrompts: (userId) => request(`/users/${userId}/prompts`),

  // Comments
  getComments: (promptId) => request(`/prompts/${promptId}/comments`),
  addComment: (promptId, body) => request(`/prompts/${promptId}/comments`, { method: 'POST', body: JSON.stringify(body) }),
};
