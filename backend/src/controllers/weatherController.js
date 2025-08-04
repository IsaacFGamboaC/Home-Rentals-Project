const axios = require('axios');

// Get weather data for a location
const getWeatherByCoordinates = async (req, res) => {
  try {
    const { lat, lon } = req.query;

    // Validation
    if (!lat || !lon) {
      return res.status(400).json({
        error: 'Missing coordinates',
        message: 'Latitude and longitude are required'
      });
    }

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lon);

    if (isNaN(latitude) || isNaN(longitude)) {
      return res.status(400).json({
        error: 'Invalid coordinates',
        message: 'Latitude and longitude must be valid numbers'
      });
    }

    // Check for API key
    if (!process.env.WEATHER_API_KEY) {
      return res.status(500).json({
        error: 'Configuration error',
        message: 'Weather API key is not configured'
      });
    }

    // Call OpenWeatherMap API
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather`;
    const params = {
      lat: latitude,
      lon: longitude,
      appid: process.env.WEATHER_API_KEY,
      units: 'metric',
      lang: 'es'
    };

    const response = await axios.get(apiUrl, { params });
    const weatherData = response.data;

    // Format the response
    const formattedWeather = {
      location: {
        name: weatherData.name,
        country: weatherData.sys.country,
        coordinates: {
          lat: weatherData.coord.lat,
          lon: weatherData.coord.lon
        }
      },
      current: {
        temperature: Math.round(weatherData.main.temp),
        feelsLike: Math.round(weatherData.main.feels_like),
        humidity: weatherData.main.humidity,
        pressure: weatherData.main.pressure,
        description: weatherData.weather[0].description,
        main: weatherData.weather[0].main,
        icon: weatherData.weather[0].icon
      },
      wind: {
        speed: weatherData.wind.speed,
        direction: weatherData.wind.deg
      },
      visibility: weatherData.visibility,
      timestamp: new Date().toISOString(),
      sunrise: new Date(weatherData.sys.sunrise * 1000).toISOString(),
      sunset: new Date(weatherData.sys.sunset * 1000).toISOString()
    };

    res.status(200).json({
      message: 'Weather data retrieved successfully',
      weather: formattedWeather
    });

  } catch (error) {
    console.error('Weather API error:', error);

    if (error.response) {
      // API responded with error status
      const status = error.response.status;
      let message = 'Weather service error';

      switch (status) {
        case 401:
          message = 'Invalid API key';
          break;
        case 404:
          message = 'Location not found';
          break;
        case 429:
          message = 'API rate limit exceeded';
          break;
        default:
          message = 'Weather service temporarily unavailable';
      }

      return res.status(502).json({
        error: 'Weather service error',
        message
      });
    }

    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        error: 'Weather service unavailable',
        message: 'Unable to connect to weather service'
      });
    }

    res.status(500).json({
      error: 'Internal server error',
      message: 'Something went wrong while fetching weather data'
    });
  }
};

// Get weather by city name (alternative endpoint)
const getWeatherByCity = async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({
        error: 'Missing city',
        message: 'City name is required'
      });
    }

    if (!process.env.WEATHER_API_KEY) {
      return res.status(500).json({
        error: 'Configuration error',
        message: 'Weather API key is not configured'
      });
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather`;
    const params = {
      q: city,
      appid: process.env.WEATHER_API_KEY,
      units: 'metric',
      lang: 'es'
    };

    const response = await axios.get(apiUrl, { params });
    const weatherData = response.data;

    const formattedWeather = {
      location: {
        name: weatherData.name,
        country: weatherData.sys.country,
        coordinates: {
          lat: weatherData.coord.lat,
          lon: weatherData.coord.lon
        }
      },
      current: {
        temperature: Math.round(weatherData.main.temp),
        feelsLike: Math.round(weatherData.main.feels_like),
        humidity: weatherData.main.humidity,
        pressure: weatherData.main.pressure,
        description: weatherData.weather[0].description,
        main: weatherData.weather[0].main,
        icon: weatherData.weather[0].icon
      },
      wind: {
        speed: weatherData.wind.speed,
        direction: weatherData.wind.deg
      },
      visibility: weatherData.visibility,
      timestamp: new Date().toISOString()
    };

    res.status(200).json({
      message: 'Weather data retrieved successfully',
      weather: formattedWeather
    });

  } catch (error) {
    console.error('Weather API error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Something went wrong while fetching weather data'
    });
  }
};

module.exports = {
  getWeatherByCoordinates,
  getWeatherByCity
};
