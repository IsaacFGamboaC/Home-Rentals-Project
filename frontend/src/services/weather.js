import api from './api';

export const weatherService = {
  // Weather by coordinates
  getWeatherByCoordinates: async (lat, lon) => {
    try {
      const response = await api.get('/api/weather/coordinates', {
        params: { lat, lon }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data');
    }
  },

  // Weather by City Name
  getWeatherByCity: async (city) => {
    try {
      const response = await api.get('/api/weather/city', {
        params: { city }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data');
    }
  }
};

export default weatherService;
