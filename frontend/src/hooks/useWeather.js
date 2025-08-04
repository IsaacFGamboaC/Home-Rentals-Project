import { useState, useEffect } from 'react';
import { weatherService } from '../services/weather';

export const useWeather = (coordinates) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    if (!coordinates?.lat || !coordinates?.lon) return;
    
    try {
      setLoading(true);
      setError(null);
      const response = await weatherService.getWeatherByCoordinates(
        coordinates.lat, 
        coordinates.lon
      );
      setWeather(response.weather);
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [coordinates?.lat, coordinates?.lon]);

  return {
    weather,
    loading,
    error,
    refetch: fetchWeather
  };
};
