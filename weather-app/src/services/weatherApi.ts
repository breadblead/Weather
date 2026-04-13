import type { WeatherResponse } from '../types/weather';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export async function fetchWeather(city: string): Promise<WeatherResponse> {
  // Пока простая проверка наличия ключа
  if (!API_KEY) {
    throw new Error('API ключ не найден. Проверь файл .env.local');
  }

  const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ru`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Ошибка: ${response.status}`);
  }
  
  const data = await response.json();
  return data;
}