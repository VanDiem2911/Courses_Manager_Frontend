import axiosClient from './axiosClient';

const contactApi = {
  send: (data) => axiosClient.post('/contacts', data),
  getAll: () => axiosClient.get('/contacts'),
  markAsRead: (id) => axiosClient.put(`/contacts/${id}/read`),
  delete: (id) => axiosClient.delete(`/contacts/${id}`),
};

export default contactApi;
