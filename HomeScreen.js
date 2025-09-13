import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, Image, StyleSheet, Animated, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { height: screenHeight } = Dimensions.get('window');

const CATEGORIES = ['Buy', 'Build', 'Legal Services', 'Rent', 'Shortlisted'];
const sampleFeatured = [
  { id: 'f1', title: '3BHK in Noida', price: '₹65L', img: 'https://picsum.photos/300/200?random=1' },
  { id: 'f2', title: 'Plot in Greater Noida', price: '₹45L', img: 'https://picsum.photos/300/200?random=2' },
  { id: 'f3', title: 'Villa in Gurugram', price: '₹2.1Cr', img: 'https://picsum.photos/300/200?random=3' },
];
const sections = [
  { key: 'Apartments', items: sampleFeatured },
  { key: 'Lands', items: sampleFeatured },
  { key: 'Villas', items: sampleFeatured },
  { key: 'Commercial', items: sampleFeatured },
];

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('Buy');
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const insets = useSafeAreaInsets();
  const [logoScale] = useState(new Animated.Value(1));

  function onCategoryPress(cat) {
    setActiveCategory(cat);
    Animated.sequence([
      Animated.timing(logoScale, { toValue: 1.2, duration: 150, useNativeDriver: true }),
      Animated.timing(logoScale, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
    if (['Buy', 'Build', 'Rent', 'Shortlisted'].includes(cat)) {
      setShowBottomSheet(true);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <View style={styles.topNav}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Ionicons name="menu-outline" size={24} color="#1f6feb" />
          </TouchableOpacity>
          <Animated.Text style={[styles.logo, { transform: [{ scale: logoScale }] }]}>SSS</Animated.Text>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <TextInput placeholder="Search properties, locations..." style={styles.search} />
          </View>
          <TouchableOpacity onPress={() => {}}>
            <View style={styles.profileIcon}>
              <Text>U</Text>
            </View>
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingVertical: 8, paddingHorizontal: 12 }}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat}
                onPress={() => onCategoryPress(cat)}
                style={[styles.tab, activeCategory === cat && styles.tabActive]}
              >
                <Ionicons
                  name={cat === 'Shortlisted' ? 'bookmark-outline' : 'home-outline'}
                  size={16}
                  color={activeCategory === cat ? '#fff' : 'gray'}
                  style={{ marginRight: 4 }}
                />
                <Text style={activeCategory === cat ? { color: '#fff', fontWeight: '700' } : {}}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={{ paddingHorizontal: 12, paddingVertical: 8 }}>
            <Text style={{ fontWeight: '800', fontSize: 16 }}>Featured Projects</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 12 }}>
            {sampleFeatured.map(item => (
              <TouchableOpacity
                key={item.id}
                onPress={() => navigation.navigate('Detail', { property: item })}
                style={styles.featureCard}
              >
                <Image source={{ uri: item.img }} style={styles.featureImage} />
                <View style={{ padding: 8 }}>
                  <Text numberOfLines={1} style={{ fontWeight: '700' }}>{item.title}</Text>
                  <Text style={{ marginTop: 4 }}>{item.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
          {sections.map(sec => (
            <View key={sec.key} style={{ marginTop: 16 }}>
              <View style={{ paddingHorizontal: 12, paddingVertical: 8 }}>
                <Text style={{ fontWeight: '800', fontSize: 16 }}>{sec.key}</Text>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: 12 }}>
                {sec.items.map(item => (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => navigation.navigate('Detail', { property: item })}
                    style={styles.thumbCard}
                  >
                    <Image source={{ uri: item.img }} style={styles.thumbImage} />
                    <Text numberOfLines={1} style={{ marginTop: 6 }}>{item.title}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          ))}
          <View style={{ padding: 12 }}>
            <Text style={{ fontWeight: '700' }}>Trending</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
              {['Noida', '3BHK', 'Villas', 'Affordable', 'Investment', 'Ready to move'].map(c => (
                <View key={c} style={styles.chip}>
                  <Text>{c}</Text>
                </View>
              ))}
            </View>
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: '700' }}>Latest Market News</Text>
              <ScrollView horizontal style={{ marginTop: 8 }}>
                {['Market up 3% this week', 'Property rates rise in NCR', 'New regulation for land deals'].map((n, i) => (
                  <View key={i} style={styles.newsCard}>
                    <Text numberOfLines={2}>{n}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>
        </ScrollView>
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.bottomIcon} onPress={() => navigation.navigate('Sell')}>
            <Ionicons name="add-circle-outline" size={40} color="#1f6feb" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topNav: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: '#f1f1f1' },
  logo: { fontWeight: '900', fontSize: 18, marginLeft: 8 },
  search: { backgroundColor: '#f5f5f5', padding: 10, borderRadius: 8 },
  profileIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#eee', alignItems: 'center', justifyContent: 'center' },
  tab: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', marginRight: 8, borderWidth: 1, borderColor: '#eee' },
  tabActive: { backgroundColor: '#1f6feb', borderColor: '#1f6feb' },
  featureCard: { width: 260, marginRight: 12, backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', elevation: 2 },
  featureImage: { width: '100%', height: 120, backgroundColor: '#ddd' },
  thumbCard: { width: 140, marginRight: 12 },
  thumbImage: { width: 140, height: 90, borderRadius: 8, backgroundColor: '#ddd' },
  chip: { backgroundColor: '#f3f4f6', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 20, marginRight: 8, marginBottom: 8 },
  newsCard: { padding: 12, backgroundColor: '#fff', borderRadius: 8, elevation: 1, marginRight: 8, width: 260 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#f1f1f1', elevation: 5 },
  bottomIcon: { padding: 8 },
});