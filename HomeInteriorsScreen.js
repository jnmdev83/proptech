import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeInteriorsScreen() {
  return <View style={styles.container}><Text>HomeInteriorsScreen - Implement interior services here</Text></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});