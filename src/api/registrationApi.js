import axiosClient from './axiosClient';

const registrationApi = {
  getAll: () => axiosClient.get('/registrations'),
  getById: (id) => axiosClient.get(`/registrations/${id}`),
  getByCourse: (courseId) => axiosClient.get(`/registrations/course/${courseId}`),
  myCourses: () => axiosClient.get('/registrations/my-courses'),
  teacherCourses: () => axiosClient.get('/registrations/teacher-courses'),
  register: (data) => axiosClient.post('/registrations', data),
  cancel: (id) => axiosClient.put(`/registrations/${id}/cancel`),
};

export default registrationApi;
