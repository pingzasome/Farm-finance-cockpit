import api from './axios';

export const seasonApi = {
  list: (params) => api.get('/seasons', { params }),
  get: (id) => api.get(`/seasons/${id}`),
  create: (data) => api.post('/seasons', data),
  update: (id, data) => api.put(`/seasons/${id}`, data),
  remove: (id) => api.delete(`/seasons/${id}`)
};
