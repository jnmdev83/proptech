import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function ShareRequirementScreen() {
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [space, setSpace] = useState('');

  const handleSubmit = () => console.log({ type, location, budget, space });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Share Your Requirement</Text>
      <TextInput placeholder="Property Type (e.g., Flat, Land)" value={type} onChangeText={setType} style={styles.input} />
      <TextInput placeholder="Location" value={location} onChangeText={setLocation} style={styles.input} />
      <TextInput placeholder="Budget" value={budget} onChangeText={setBudget} style={styles.input} keyboardType="numeric" />
      <TextInput placeholder="Space (e.g., 1000 sq ft)" value={space} onChangeText={setSpace} style={styles.input} />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20 }, title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 }, input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 } });