import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PropertySearchScreen() {
  return <View style={styles.container}><Text>PropertySearchScreen - Implement search functionality here</Text></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});