// Header.js
import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function Header({ logoScale }) {
  const navigation = useNavigation();
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <Ionicons name="menu-outline" size={30} color="#333" />
      </TouchableOpacity>
      <View style={styles.searchContainer}>
        <TextInput placeholder="Search properties..." style={styles.search} />
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
        <View style={styles.profileIcon}>
          <Text>U</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  searchContainer: {
    flex: 1,
    marginHorizontal: 12,
  },
  search: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 8,
  },
  profileIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
  },
});