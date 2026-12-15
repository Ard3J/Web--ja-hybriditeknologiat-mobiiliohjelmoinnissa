import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { responseToWeatherData, WeatherData } from './types/weatherData';

export default function App() {
  const [location, setLocation] = useState<string>("")
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [input, setInput] = useState<string>("")
  const apiKey = process.env.EXPO_PUBLIC_APIKEY

  useEffect(() => {
    if(!location.trim()) return
    const url = 'https://api.openweathermap.org/data/2.5/weather?q=' + encodeURIComponent(location) + '&appid=' + apiKey + '&units=metric&lang=fi'
  
    async function fetchWeather(): Promise<void> {
      try {
        const res = await fetch(url)
        if(!res.ok) {
          console.error(`Network response was not ok: ${res.status} ${res.statusText}`)
          return
        }
        const json = await res.json()
        setWeather(responseToWeatherData(json))
      } catch (error) {
        console.error('Failed to fetch weather data: ', error)
      }
    }

    fetchWeather()
    return () => {
      
    }
  }, [location])
  
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Etsi säätila:</Text>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.search}
          placeholder='Paikkakunta'
          value={input}
          onChangeText={setInput}
          returnKeyType='search'
          onSubmitEditing={() => setLocation(input.trim())}
        />
        <TouchableOpacity
          style={styles.button}
          onPress={() => setLocation(input.trim())}
        >
          <Text>Hae</Text>
        </TouchableOpacity>
      </View>
      
      {weather && (
         // {"\n"} koska useampi <Text> ja-lauseessa antaa erroria
        <Text style={styles.weather}>
          {weather.name}: {weather.description} {"\n"}
          {weather.temp} C, tuntuu kuin {weather.feels_like} C,  {"\n"}
          tuulennopeus: {weather.windSpeed} m/s suuntaan {weather.windDeg} astetta
        </Text>
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 20
  },
  search: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 8,
    height: 40,
    minWidth: 100,
    marginTop: 8
  },
  searchBar: {
    flexDirection: 'row'
  },
  button: {
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: 'lightblue',
    borderRadius: 6,
    marginLeft: 8,
    height: 40,
    width: 50,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center'
  },
  weather: {
    marginTop: 8
  }
});
