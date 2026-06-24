import api from './api';

const employeeService = {
  getAll: async (params = {}) => {
    const response = await api.get('/employees', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  },

  create: async (employee) => {
    const response = await api.post('/employees', employee);
    return response.data;
  },

  update: async (id, employee) => {
    const response = await api.put(`/employees/${id}`, employee);
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/employees/${id}`);
  },
};

export default employeeService;
