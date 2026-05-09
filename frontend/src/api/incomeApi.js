import api from './axios';

export const incomeApi = {
  list: (params) => api.get('/incomes', { params }),
  get: (id) => api.get(`/incomes/${id}`),
  create: (data) => api.post('/incomes', data),
  update: (id, data) => api.put(`/incomes/${id}`, data),
  remove: (id) => api.delete(`/incomes/${id}`)
};
