import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const SIDEBAR_ITEMS = [
  { id: 'home', title: 'Home', icon: 'home-outline', screen: 'HomeMain' },
  { id: 'dashboard', title: 'Dashboard', icon: 'grid-outline', screen: 'Dashboard' },
  { id: 'search', title: 'Property Search', icon: 'search-outline', screen: 'PropertySearch' },
  { id: 'share', title: 'Share Requirement', icon: 'share-outline', screen: 'ShareRequirement' },
  { id: 'news', title: 'Property News', icon: 'newspaper-outline', screen: 'PropertyNews' },
  { id: 'help', title: 'Help', icon: 'help-circle-outline', screen: 'Help' },
  { id: 'loans', title: 'Home Loans', icon: 'cash-outline', screen: 'HomeLoans' },
  { id: 'interiors', title: 'Home Interiors', icon: 'color-palette-outline', screen: 'HomeInteriors' },
  { id: 'terms', title: 'Terms of Service', icon: 'document-text-outline', screen: 'Terms' },
];

export function DrawerContent(props) {
  const navigation = useNavigation();
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock auth; replace with real auth logic

  return (
    <View style={styles.container}>
      {isLoggedIn ? (
        <View style={styles.profileSection}>
          <View style={styles.profileIcon}>
            <Text style={styles.profileInitial}>U</Text>
          </View>
          <Text style={styles.profileName}>User Name</Text>
          <Text style={styles.profileEmail}>user@example.com</Text>
        </View>
      ) : (
        <View style={styles.authSection}>
          <TouchableOpacity style={styles.authButton} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.authButtonText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.authButton} onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.authButtonText}>Signup</Text>
          </TouchableOpacity>
        </View>
      )}
      <ScrollView>
        {SIDEBAR_ITEMS.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Ionicons name={item.icon} size={24} color="#1f6feb" style={styles.icon} />
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  profileSection: { alignItems: 'center', marginBottom: 20 },
  profileIcon: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#eee', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  profileInitial: { fontSize: 24, fontWeight: '700' },
  profileName: { fontSize: 18, fontWeight: '600' },
  profileEmail: { fontSize: 14, color: '#666' },
  authSection: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  authButton: { backgroundColor: '#1f6feb', padding: 10, borderRadius: 8 },
  authButtonText: { color: '#fff', fontWeight: '600' },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  icon: { marginRight: 12 },
  itemText: { fontSize: 16, color: '#333' },
});