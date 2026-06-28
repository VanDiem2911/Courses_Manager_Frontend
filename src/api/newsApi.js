import axiosClient from './axiosClient';

const newsApi = {
  getAll: () => axiosClient.get('/news'),
  getById: (id) => axiosClient.get(`/news/${id}`),
  create: (data) => axiosClient.post('/news', data),
  update: (id, data) => axiosClient.put(`/news/${id}`, data),
  delete: (id) => axiosClient.delete(`/news/${id}`),
};

export default newsApi;
