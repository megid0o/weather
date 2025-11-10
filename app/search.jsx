import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { getWeatherByCity } from '../config/weather';
import WeatherCard from '../components/WeatherCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function SearchScreen() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const router = useRouter();

  const searchWeather = async () => {
    if (!city.trim()) {
      Alert.alert('Ошибка', 'Введите название города');
      return;
    }

    setLoading(true);
    try {
      const data = await getWeatherByCity(city.trim());
      setWeatherData(data);
      
      // Добавляем в историю поиска
      if (!searchHistory.find(item => item.id === data.id)) {
        setSearchHistory(prev => [data, ...prev.slice(0, 4)]);
      }
    } catch (error) {
      Alert.alert('Ошибка', error.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCitySelect = (cityData) => {
    setCity(cityData.name);
    setWeatherData(cityData);
  };

  const viewForecast = () => {
    if (weatherData) {
      router.push({
        pathname: '/forecast',
        params: { city: weatherData.name }
      });
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView}>
        {/* Поисковая строка */}
        <View style={styles.searchContainer}>
          <View style={styles.inputContainer}>
            <Ionicons name="search" size={20} color="#64748B" />
            <TextInput
              style={styles.input}
              placeholder="Введите город..."
              value={city}
              onChangeText={setCity}
              onSubmitEditing={searchWeather}
              returnKeyType="search"
            />
          </View>
          
          <TouchableOpacity style={styles.searchButton} onPress={searchWeather}>
            <Text style={styles.searchButtonText}>Найти</Text>
          </TouchableOpacity>
        </View>

        {loading && <LoadingSpinner message="Получаем данные о погоде..." />}

        {/* Результаты поиска */}
        {weatherData && (
          <View style={styles.results}>
            <WeatherCard 
              weatherData={weatherData} 
              onPress={viewForecast}
              showDetails={true}
            />
            
            <TouchableOpacity 
              style={styles.forecastButton}
              onPress={viewForecast}
            >
              <Ionicons name="calendar" size={20} color="#fff" />
              <Text style={styles.forecastButtonText}>Подробный прогноз</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* История поиска */}
        {searchHistory.length > 0 && (
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Недавние поиски</Text>
            {searchHistory.map((cityData) => (
              <TouchableOpacity
                key={cityData.id}
                style={styles.historyItem}
                onPress={() => handleCitySelect(cityData)}
              >
                <Ionicons name="location" size={16} color="#64748B" />
                <Text style={styles.historyText}>{cityData.name}</Text>
                <Text style={styles.historyTemp}>
                  {Math.round(cityData.main.temp)}°C
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    marginLeft: 8,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#6366F1',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  results: {
    paddingHorizontal: 16,
  },
  forecastButton: {
    flexDirection: 'row',
    backgroundColor: '#8B5CF6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 24,
  },
  forecastButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  historySection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 12,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  historyText: {
    flex: 1,
    fontSize: 16,
    color: '#475569',
    marginLeft: 12,
  },
  historyTemp: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6366F1',
  },
});