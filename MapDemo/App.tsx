import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useState, useEffect } from 'react';
import Map from './components/Map';
import { Region } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';

export default function App() {
  const [location, setLocation] = useState<Region>({
    latitude: 65.0800,
    longitude: 25.4800,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421
  })

  useEffect(() => {
    getCurrentLocation()
  }, [])
  

  const getCurrentLocation = async (): Promise<void> => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync()

      if (status !== 'granted') {
        console.log("Permisson denied")
        return
      }

    const currentLocation = await Location.getCurrentPositionAsync({accuracy: Location.Accuracy.High})
    setLocation({
      latitude: currentLocation.coords.latitude,
      longitude: currentLocation.coords.longitude,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421
    })
    //  Vaihtoehtoisesti:
    // setLocation(...location, latitude: currentLocation.coords.latitude,longitude: currentLocation.coords.longitude)
  } catch (error) {
    console.log(error)
  }
}

  return (
    <SafeAreaView style={styles.container}>
      <Map region={location}/>
      <StatusBar style="auto" />
    </SafeAreaView >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
