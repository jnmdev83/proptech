import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DashboardScreen() {
  const dailyViews = 5;
  const totalProperties = 20;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text>Properties viewed today: {dailyViews}</Text>
      <Text>Total properties viewed: {totalProperties}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20 }, title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 } });