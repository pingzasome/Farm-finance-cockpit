import api from './axios';

export const analyticsApi = {
  summary: (params) => api.get('/analytics/summary', { params }),
  monthly: (params) => api.get('/analytics/monthly', { params }),
  categoryExpenses: (params) => api.get('/analytics/category-expenses', { params }),
  gardenProfit: (params) => api.get('/analytics/garden-profit', { params }),
  fertilizer: (params) => api.get('/analytics/fertilizer', { params }),
  exportUrl: (params = {}) => {
    const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value !== '' && value !== undefined));
    return `${api.defaults.baseURL}/analytics/export?${query.toString()}`;
  }
};
