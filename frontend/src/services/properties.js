import api from './api';

export const propertiesService = {
  getAllProperties: async (params = {}) => {
    try {
      const response = await api.get('/api/properties', { params });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch properties');
    }
  },

  getPropertyById: async (id) => {
    try {
      const response = await api.get(`/api/properties/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch property details');
    }
  },

  getPropertiesStats: async () => {
    try {
      const response = await api.get('/api/properties/stats');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch properties statistics');
    }
  }
};

export default propertiesService;
