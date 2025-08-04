import { useWeather } from '../../hooks/useWeather';
import Card from '../ui/Card';
import LoadingSpinner from '../ui/LoadingSpinner';

const WeatherWidget = ({ coordinates, locationName }) => {
  const { weather, loading, error, refetch } = useWeather(coordinates);

  if (loading) {
    return (
      <Card className="text-center py-6">
        <div className="flex items-center justify-center">
          <LoadingSpinner size="sm" />
          <span className="ml-2 text-gray-600">Loading weather...</span>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="text-center py-6">
        <div className="text-red-600 mb-2">
          <span className="text-2xl">⚠️</span>
        </div>
        <h4 className="text-sm font-medium text-gray-900 mb-1">
          Weather Unavailable
        </h4>
        <p className="text-xs text-gray-600 mb-3">{error}</p>
        <button
          onClick={refetch}
          className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Retry
        </button>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card className="text-center py-6">
        <div className="text-gray-400 mb-2">
          <span className="text-2xl">🌤️</span>
        </div>
        <p className="text-sm text-gray-600">No weather data available</p>
      </Card>
    );
  }

  const getWeatherIcon = (iconCode) => {
    // Map OpenWeatherMap icons to emojis
    const iconMap = {
      '01d': '☀️', '01n': '🌙',
      '02d': '⛅', '02n': '☁️',
      '03d': '☁️', '03n': '☁️',
      '04d': '☁️', '04n': '☁️',
      '09d': '🌧️', '09n': '🌧️',
      '10d': '🌦️', '10n': '🌧️',
      '11d': '⛈️', '11n': '⛈️',
      '13d': '🌨️', '13n': '🌨️',
      '50d': '🌫️', '50n': '🌫️'
    };
    return iconMap[iconCode] || '🌤️';
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Current Weather
        </h3>
        <span className="text-2xl">
          {getWeatherIcon(weather.current.icon)}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Location:</span>
          <span className="text-sm font-medium text-gray-900">
            {weather.location.name || locationName}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Temperature:</span>
          <span className="text-lg font-bold text-blue-600">
            {weather.current.temperature}°C
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Feels like:</span>
          <span className="text-sm text-gray-900">
            {weather.current.feelsLike}°C
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Condition:</span>
          <span className="text-sm text-gray-900 capitalize">
            {weather.current.description}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Humidity:</span>
          <span className="text-sm text-gray-900">
            {weather.current.humidity}%
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Wind:</span>
          <span className="text-sm text-gray-900">
            {weather.wind.speed} m/s
          </span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Last updated: {new Date(weather.timestamp).toLocaleTimeString()}
        </p>
      </div>
    </Card>
  );
};

export default WeatherWidget;
