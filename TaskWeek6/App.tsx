import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CameraView, CameraType, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useState } from 'react';

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back')
  const [permission, requestPermission] = useCameraPermissions()
  const [scanned, setScanned] = useState(false)
  const [scannedData, setScannedData] = useState<string | null>(null)

  if (!permission) return <View />

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Permission required to use camera</Text>
        <Button onPress={requestPermission} title="Grant permission"/>
      </View>
    )
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'))
  }

  function handleBarcodeScan(result: BarcodeScanningResult) {
    setScanned(true)
    setScannedData(`${result.type} : ${result.data}`)
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        barcodeScannerSettings={{barcodeTypes: []}}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScan}
        />
      {scanned && (
        <View style={styles.result}>
          <Text>{scannedData}</Text>
          <Button
            title="Scan again"
            onPress={() => {
              setScanned(false)
              setScannedData(null)
          }}>
          </Button>
        </View>
      )}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.buttonText}>Toggle camera</Text>
        </TouchableOpacity>
      </View>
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
  message: {
    textAlign: 'center'
  },
  camera: {
    flex: 1,
    width: '100%',
    height: '100%'
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64
  },
  button: {
    flex: 1,
    alignItems: 'center'
  },
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white'
  },
  result: {
    position: 'absolute',
    backgroundColor: '#ddd',
    padding: 12,
    borderRadius: 8
  }
});
