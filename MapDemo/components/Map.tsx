import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import MapView, { Region } from 'react-native-maps'

interface MapProps {
  region: Region
}

export default function Map({region}: MapProps) {
  return (
    <MapView style={styles.maps} region={region}>

    </MapView>
  )
}

const styles = StyleSheet.create({
  maps: {
    flex: 1,
    width: '100%',
    height: '100%'
  },
});
