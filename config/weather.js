// Замените 'YOUR_API_KEY' на ваш настоящий API ключ
export const WEATHER_API_KEY = 'YOUR_API_KEY';
export const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';

export const getWeatherByCity = async (cityName) => {
  try {
    const response = await fetch(
      `${WEATHER_API_URL}/weather?q=${cityName}&appid=${WEATHER_API_KEY}&units=metric&lang=ru`
    );
    
    if (!response.ok) {
      throw new Error('Город не найден');
    }
    
    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Ошибка при получении данных');
  }
};

export const getForecastByCity = async (cityName) => {
  try {
    const response = await fetch(
      `${WEATHER_API_URL}/forecast?q=${cityName}&appid=${WEATHER_API_KEY}&units=metric&lang=ru`
    );
    
    if (!response.ok) {
      throw new Error('Город не найден');
    }
    
    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Ошибка при получении данных');
  }
};

export const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

export const getWeatherBackground = (weatherMain) => {
  const backgrounds = {
    Clear: ['#87CEEB', '#98D8E8'], // Голубой градиент для ясной погоды
    Clouds: ['#B0C4DE', '#D3D3D3'], // Серый градиент для облаков
    Rain: ['#4682B4', '#5F9EA0'],   // Синий градиент для дождя
    Snow: ['#E6F3FF', '#F0F8FF'],   // Бело-голубой для снега
    Thunderstorm: ['#4A4A4A', '#696969'], // Темный для грозы
    Drizzle: ['#778899', '#708090'], // Для мороси
    Mist: ['#A9A9A9', '#C0C0C0'],   // Для тумана
  };
  
  return backgrounds[weatherMain] || ['#6366F1', '#8B5CF6']; // Фиолетовый по умолчанию
};