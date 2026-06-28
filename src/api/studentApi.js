import axiosClient from './axiosClient';

const studentApi = {
  getAll: () => axiosClient.get('/students'),
  getById: (id) => axiosClient.get(`/students/${id}`),
  create: (data) => axiosClient.post('/students', data),
  update: (id, data) => axiosClient.put(`/students/${id}`, data),
  delete: (id) => axiosClient.delete(`/students/${id}`),
  search: (keyword) => axiosClient.get('/students/search', { params: { keyword } }),
};

export default studentApi;
