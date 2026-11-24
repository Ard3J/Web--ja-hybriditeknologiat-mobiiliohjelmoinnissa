import * as React from 'react';
import { useEffect, useState } from 'react';
import {View, Text, StyleSheet} from "react-native";
import { useProfile } from '../hooks/useProfile';

const HomeScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const { getProfile } = useProfile();
  useEffect(() => {
    (async () => {
      const profile = await getProfile();
      if (profile?.email) setEmail(profile.email);
    })();
  }, [getProfile]);

  return (
    <View style={styles.container}>
      <Text>Welcome to the Home screen!</Text>
      {email ? <Text>Email: {email}</Text> : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
})

export default HomeScreen;
