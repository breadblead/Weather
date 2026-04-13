import { useEffect, useState } from 'react';
import { fetchWeather } from './services/weatherApi';
import type { WeatherResponse } from './types/weather';

function App() {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const testFetch = async () => {
      try {
        const data = await fetchWeather('Москва');
        console.log('API работает! Данные:', data);
        setWeather(data);
      } catch (err) {
        console.error('Ошибка:', err);
        setError(err instanceof Error ? err.message : 'Неизвестная ошибка');
      }
    };
    
    testFetch();
  }, []);

  return (
    <div>
      <h1>Weather App</h1>
      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}
      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>Температура: {Math.round(weather.main.temp)}°C</p>
          <p>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;