import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function PropertyNewsScreen() {
  const newsItems = [{ title: 'Market up 5% in NCR', content: 'Details about property market rise.' }, { title: 'New developments in Noida', content: 'Upcoming projects and areas.' }];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Property News</Text>
      <ScrollView>{newsItems.map((item, index) => <View key={index} style={styles.newsItem}><Text style={styles.newsTitle}>{item.title}</Text><Text>{item.content}</Text></View>)}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20 }, title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 }, newsItem: { marginBottom: 15 }, newsTitle: { fontWeight: 'bold' } });