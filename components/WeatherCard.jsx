import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { getWeatherIcon, getWeatherBackground } from '../config/weather';

export default function WeatherCard({ weatherData, onPress, showDetails = false }) {
  if (!weatherData) return null;

  const { name, main, weather, wind } = weatherData;
  const weatherMain = weather[0]?.main || 'Clear';
  const gradient = getWeatherBackground(weatherMain);

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: gradient[0] }]} 
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.header}>
        <Text style={styles.cityName}>{name}</Text>
        <Text style={styles.temperature}>{Math.round(main.temp)}°C</Text>
      </View>
      
      <View style={styles.weatherMain}>
        <Image
          source={{ uri: getWeatherIcon(weather[0]?.icon) }}
          style={styles.weatherIcon}
        />
        <Text style={styles.weatherDescription}>
          {weather[0]?.description}
        </Text>
      </View>

      {showDetails && (
        <View style={styles.details}>
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Ощущается</Text>
              <Text style={styles.detailValue}>{Math.round(main.feels_like)}°C</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Влажность</Text>
              <Text style={styles.detailValue}>{main.humidity}%</Text>
            </View>
          </View>
          
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Ветер</Text>
              <Text style={styles.detailValue}>{wind.speed} м/с</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Давление</Text>
              <Text style={styles.detailValue}>{main.pressure} hPa</Text>
            </View>
          </View>
          
          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Мин.</Text>
              <Text style={styles.detailValue}>{Math.round(main.temp_min)}°C</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Макс.</Text>
              <Text style={styles.detailValue}>{Math.round(main.temp_max)}°C</Text>
            </View>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  temperature: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  weatherIcon: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  weatherDescription: {
    fontSize: 18,
    color: '#fff',
    textTransform: 'capitalize',
    flex: 1,
  },
  details: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});