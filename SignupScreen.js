import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SignupScreen() {
  return <View style={styles.container}><Text>SignupScreen - Implement signup form here</Text></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
});