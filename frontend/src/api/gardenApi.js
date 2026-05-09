import api from './axios';

export const gardenApi = {
  list: (params) => api.get('/gardens', { params }),
  get: (id) => api.get(`/gardens/${id}`),
  create: (data) => api.post('/gardens', data),
  update: (id, data) => api.put(`/gardens/${id}`, data),
  remove: (id) => api.delete(`/gardens/${id}`)
};
