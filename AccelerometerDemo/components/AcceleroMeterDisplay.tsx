import { Text, StyleSheet } from 'react-native'
import { AcceleroMeterData } from '../types/AcceloreMeterData';

interface AcceleroMeterDisplayProps {
  data: AcceleroMeterData
}

export default function AcceleroMeterDisplay({data}: AcceleroMeterDisplayProps) {
  return (
    <>
      <Text style={styles.text}>x: {data.x.toFixed(2)}</Text>
      <Text style={styles.text}>y: {data.y.toFixed(2)}</Text>
      <Text style={styles.text}>z: {data.z.toFixed(2)}</Text>
    </>
  )
}

const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    marginBottom: 16
  }
});
