import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function Layout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6366F1',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#f8fafc',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Погода',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="search"
          options={{
            title: 'Поиск города',
          }}
        />
        <Stack.Screen
          name="forecast"
          options={{
            title: 'Прогноз погоды',
          }}
        />
        <Stack.Screen
          name="favorites"
          options={{
            title: 'Избранные города',
          }}
        />
      </Stack>
    </>
  );
}