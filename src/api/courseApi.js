import axiosClient from './axiosClient';

const courseApi = {
  getAll: () => axiosClient.get('/courses'),
  getById: (id) => axiosClient.get(`/courses/${id}`),
  create: (data) => axiosClient.post('/courses', data),
  update: (id, data) => axiosClient.put(`/courses/${id}`, data),
  delete: (id) => axiosClient.delete(`/courses/${id}`),
  search: (params) => axiosClient.get('/courses/search', { params }),
  myTeachingCourses: () => axiosClient.get('/courses/my-teaching-courses'),
};

export default courseApi;
