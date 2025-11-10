import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { getForecastByCity, getWeatherIcon } from '../config/weather';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ForecastScreen() {
  const { city } = useLocalSearchParams();
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadForecast();
  }, [city]);

  const loadForecast = async () => {
    try {
      const data = await getForecastByCity(city);
      setForecastData(data);
    } catch (error) {
      Alert.alert('Ошибка', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Группируем прогноз по дням
  const groupForecastByDay = (list) => {
    const grouped = {};
    
    list.forEach(item => {
      const date = new Date(item.dt * 1000).toLocaleDateString('ru-RU');
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(item);
    });
    
    return grouped;
  };

  if (loading) {
    return <LoadingSpinner message="Загружаем прогноз..." />;
  }

  if (!forecastData) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Не удалось загрузить прогноз</Text>
      </View>
    );
  }

  const dailyForecast = groupForecastByDay(forecastData.list);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.cityName}>{forecastData.city.name}</Text>
        <Text style={styles.forecastTitle}>5-дневный прогноз</Text>
      </View>

      {Object.entries(dailyForecast).map(([date, dayData]) => {
        const day = dayData[0];
        const minTemp = Math.round(Math.min(...dayData.map(item => item.main.temp_min)));
        const maxTemp = Math.round(Math.max(...dayData.map(item => item.main.temp_max)));
        
        return (
          <View key={date} style={styles.dayCard}>
            <View style={styles.dayHeader}>
              <Text style={styles.date}>
                {new Date(day.dt * 1000).toLocaleDateString('ru-RU', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long'
                })}
              </Text>
              <View style={styles.tempRange}>
                <Text style={styles.maxTemp}>{maxTemp}°</Text>
                <Text style={styles.minTemp}>/{minTemp}°</Text>
              </View>
            </View>
            
            <View style={styles.weatherInfo}>
              <View style={styles.weatherMain}>
                <Text style={styles.weatherDescription}>
                  {day.weather[0].description}
                </Text>
                <View style={styles.weatherDetails}>
                  <Text style={styles.detailText}>
                    💧 {day.main.humidity}% • 💨 {day.wind.speed} м/с
                  </Text>
                </View>
              </View>
              
              <View style={styles.weatherIconContainer}>
                <Text style={styles.temp}>{Math.round(day.main.temp)}°C</Text>
                <Image
                  source={{ uri: getWeatherIcon(day.weather[0].icon) }}
                  style={styles.weatherIcon}
                />
              </View>
            </View>

            {/* Почасовой прогноз */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.hourlyForecast}>
                {dayData.slice(0, 8).map((hour) => (
                  <View key={hour.dt} style={styles.hourItem}>
                    <Text style={styles.hourTime}>
                      {new Date(hour.dt * 1000).getHours()}:00
                    </Text>
                    <Image
                      source={{ uri: getWeatherIcon(hour.weather[0].icon) }}
                      style={styles.hourIcon}
                    />
                    <Text style={styles.hourTemp}>
                      {Math.round(hour.main.temp)}°
                    </Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  forecastTitle: {
    fontSize: 16,
    color: '#64748B',
  },
  dayCard: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  tempRange: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  maxTemp: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#EF4444',
  },
  minTemp: {
    fontSize: 16,
    color: '#64748B',
  },
  weatherInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  weatherMain: {
    flex: 1,
  },
  weatherDescription: {
    fontSize: 16,
    color: '#475569',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  weatherDetails: {
    flexDirection: 'row',
  },
  detailText: {
    fontSize: 14,
    color: '#64748B',
  },
  weatherIconContainer: {
    alignItems: 'center',
  },
  temp: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  weatherIcon: {
    width: 50,
    height: 50,
  },
  hourlyForecast: {
    flexDirection: 'row',
  },
  hourItem: {
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  hourTime: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  hourIcon: {
    width: 32,
    height: 32,
    marginBottom: 4,
  },
  hourTemp: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  errorText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#64748B',
  },
});