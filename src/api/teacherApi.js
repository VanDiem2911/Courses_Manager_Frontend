import axiosClient from './axiosClient';

const teacherApi = {
  getAll: () => axiosClient.get('/teachers'),
  getById: (id) => axiosClient.get(`/teachers/${id}`),
  create: (data) => axiosClient.post('/teachers', data),
  update: (id, data) => axiosClient.put(`/teachers/${id}`, data),
  delete: (id) => axiosClient.delete(`/teachers/${id}`),
  search: (keyword) => axiosClient.get('/teachers/search', { params: { keyword } }),
};

export default teacherApi;
