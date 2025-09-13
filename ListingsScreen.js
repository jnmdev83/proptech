import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
  Modal,
  ScrollView,
  BackHandler,
  Pressable, // For outside tap detection
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';


export default function ListingsScreen({ navigation, route }) {
  const { top } = useSafeAreaInsets();
  const { type } = route.params || {};
  const title = `${type || 'Property'} Listings`;

  const [sortFilter, setSortFilter] = useState({ sort: 'Latest' });
  const [showSortModal, setShowSortModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({ 
    budget: null, 
    distance: null, 
    location: null, 
    bhk: null, 
    propertyType: null 
  });

  // Enhanced data with BHK, propertyType, varied NCR locations/prices/areas
  const rawData = Array.from({ length: 15 }).map((_, i) => {
    const bhkOptions = ['1BHK', '2BHK', '3BHK', '4BHK'];
    const typeOptions = ['Flat', 'Independent House', 'Villa', 'Plot/Land', 'Commercial'];
    const priceStrs = ['₹5L', '₹10L', '₹25L', '₹35L', '₹50L', '₹65L', '₹80L', '₹1Cr', '₹1.2Cr', '₹1.5Cr', '₹2Cr', '₹2.5Cr', '₹3Cr'];
    const locations = [
      'Sector 62, Noida', 'Sector 75, Noida', 'Sector 150, Noida', 'Greater Noida West', 'Sector 137, Noida',
      'Sector 50, Noida', 'Sector 119, Noida', 'Dwarka Expressway, Gurgaon', 'Golf Course Road, Gurgaon',
      'Sector 134, Noida', 'Sector 168, Noida', 'Sector 129, Noida', 'Yamuna Expressway, Greater Noida', 'Sector 16B, Greater Noida'
    ];
    return {
      id: 'p' + i,
      title: `${type || 'Property'} ${i + 1}`,
      priceStr: priceStrs[i % priceStrs.length],
      price: parseIndianPrice(priceStrs[i % priceStrs.length]),
      area: [600, 800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2400, 2600, 2800, 3000, 1200, 1500][i % 15],
      bhk: bhkOptions[Math.floor(i / 3) % bhkOptions.length],
      propertyType: typeOptions[Math.floor(i / 5) % typeOptions.length],
      location: locations[i % locations.length],
      img: `https://picsum.photos/400/250?random=${i + 10}`,
    };
  });

  // Filtered data
  const filteredData = rawData.filter((item) => {
    let matches = true;

    // Budget filter
    if (appliedFilters.budget) {
      const price = item.price;
      if (appliedFilters.budget === 'under10L' && price > 1000000) matches = false;
      if (appliedFilters.budget === '10L50L' && (price < 1000000 || price > 5000000)) matches = false;
      if (appliedFilters.budget === '50L1Cr' && (price < 5000000 || price > 10000000)) matches = false;
      if (appliedFilters.budget === '1Cr2Cr' && (price < 10000000 || price > 20000000)) matches = false;
      if (appliedFilters.budget === 'above2Cr' && price <= 20000000) matches = false;
    }

    // Distance filter (simulate based on sector proximity to 62)
    if (appliedFilters.distance) {
      const sectorMatch = item.location.match(/Sector (\d+)/);
      const sectorNum = sectorMatch ? parseInt(sectorMatch[1]) : 999;
      const distKm = Math.abs(sectorNum - 62); // Simple distance sim
      if (appliedFilters.distance === '5km' && distKm > 5) matches = false;
      if (appliedFilters.distance === '10km' && distKm > 10) matches = false;
      if (appliedFilters.distance === '20km' && distKm > 20) matches = false;
    }

    // Location filter
    if (appliedFilters.location && !item.location.toLowerCase().includes(appliedFilters.location.toLowerCase())) matches = false;

    // BHK filter
    if (appliedFilters.bhk && item.bhk !== appliedFilters.bhk) matches = false;

    // Property Type filter
    if (appliedFilters.propertyType && item.propertyType !== appliedFilters.propertyType) matches = false;

    return matches;
  });

  // Sorted data
  const sortedData = [...filteredData].sort((a, b) => {
    if (sortFilter.sort === 'Price Low to High') return a.price - b.price;
    if (sortFilter.sort === 'Price High to Low') return b.price - a.price;
    if (sortFilter.sort === 'Area Low to High') return a.area - b.area;
    if (sortFilter.sort === 'Area High to Low') return b.area - a.area;
    return 0; // Latest/default
  });

  // Parse Indian price to number
  function parseIndianPrice(priceStr) {
    const numStr = priceStr.replace('₹', '').toLowerCase();
    let multiplier = 1;
    if (numStr.includes('cr')) multiplier = 10000000;
    else if (numStr.includes('l')) multiplier = 100000;
    return parseFloat(numStr.replace(/[a-z]/g, '')) * multiplier || 0;
  }

  // Clear specific filter
  const clearFilter = (filterType) => {
    setAppliedFilters((prev) => ({ ...prev, [filterType]: null }));
  };

  // Apply filters
  const applyBudget = (budgetKey) => setAppliedFilters((prev) => ({ ...prev, budget: budgetKey }));
  const applyDistance = (distKey) => setAppliedFilters((prev) => ({ ...prev, distance: distKey }));
  const applyLocation = (loc) => setAppliedFilters((prev) => ({ ...prev, location: loc }));
  const applyBHK = (bhk) => setAppliedFilters((prev) => ({ ...prev, bhk }));
  const applyPropertyType = (ptype) => setAppliedFilters((prev) => ({ ...prev, propertyType: ptype }));

  // Clear all filters
  const clearAllFilters = () => {
    setAppliedFilters({ budget: null, distance: null, location: null, bhk: null, propertyType: null });
  };

  // Filter labels
  const getFilterLabel = (key, type) => {
    const budgets = { under10L: 'Under ₹10L', '10L50L': '₹10L-₹50L', '50L1Cr': '₹50L-₹1Cr', '1Cr2Cr': '₹1Cr-₹2Cr', above2Cr: 'Above ₹2Cr' };
    const distances = { '5km': 'Within 5 km', '10km': 'Within 10 km', '20km': 'Within 20 km' };
    if (type === 'budget') return budgets[key] || '';
    if (type === 'distance') return distances[key] || '';
    return key; // For bhk, propertyType, location
  };

  // Handle hardware back button for both modals
  useEffect(() => {
    const backAction = () => {
      if (showSortModal || showFilterModal) {
        setShowSortModal(false);
        setShowFilterModal(false);
        return true; // Prevent default back action
      }
      return false; // Allow default back action
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove(); // Cleanup
  }, [showSortModal, showFilterModal]);

  return (
    <View style={{ flex: 1, paddingTop: top }}>
      <TopNav onBack={() => navigation.goBack()} title={title} />
      <View style={{ padding: 12 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <Text style={{ fontWeight: '700' }}>{sortedData.length} results</Text>
          <TouchableOpacity onPress={() => setShowSortModal(true)}>
            <Text>Sort: {sortFilter.sort}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.filterRow}>
          <TouchableOpacity style={styles.filterBtn} onPress={() => setShowFilterModal(true)}>
            <Text>Filters</Text>
          </TouchableOpacity>
          {appliedFilters.budget && (
            <View style={styles.filterChipContainer}>
              <Text style={styles.filterTag}>{getFilterLabel(appliedFilters.budget, 'budget')}</Text>
              <TouchableOpacity onPress={() => clearFilter('budget')}>
                <Text style={styles.crossButton}>❌</Text>
              </TouchableOpacity>
            </View>
          )}
          {appliedFilters.distance && (
            <View style={styles.filterChipContainer}>
              <Text style={styles.filterTag}>{getFilterLabel(appliedFilters.distance, 'distance')}</Text>
              <TouchableOpacity onPress={() => clearFilter('distance')}>
                <Text style={styles.crossButton}>❌</Text>
              </TouchableOpacity>
            </View>
          )}
          {appliedFilters.location && (
            <View style={styles.filterChipContainer}>
              <Text style={styles.filterTag}>{appliedFilters.location}</Text>
              <TouchableOpacity onPress={() => clearFilter('location')}>
                <Text style={styles.crossButton}>❌</Text>
              </TouchableOpacity>
            </View>
          )}
          {appliedFilters.bhk && (
            <View style={styles.filterChipContainer}>
              <Text style={styles.filterTag}>{appliedFilters.bhk}</Text>
              <TouchableOpacity onPress={() => clearFilter('bhk')}>
                <Text style={styles.crossButton}>❌</Text>
              </TouchableOpacity>
            </View>
          )}
          {appliedFilters.propertyType && (
            <View style={styles.filterChipContainer}>
              <Text style={styles.filterTag}>{appliedFilters.propertyType}</Text>
              <TouchableOpacity onPress={() => clearFilter('propertyType')}>
                <Text style={styles.crossButton}>❌</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      <FlatList
        data={sortedData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('Detail', { 
              property: { 
                ...item, 
                location: item.location || 'Noida' 
              } 
            })}
          >
            <Image source={{ uri: item.img }} style={styles.cardImage} />
            <View style={{ padding: 8 }}>
              <Text style={{ fontWeight: '700' }}>{item.title}</Text>
              <Text style={{ marginTop: 4 }}>{item.location}</Text>
              <Text style={{ marginTop: 6, fontWeight: '700' }}>{item.priceStr}</Text>
              <Text style={{ marginTop: 2, color: '#666', fontSize: 12 }}>{item.bhk} | {item.area} sqft</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ padding: 12, paddingBottom: "10%" }}
      />

      {/* Sort Modal */}
      <Modal 
        visible={showSortModal} 
        transparent 
        animationType="slide"
        onRequestClose={() => setShowSortModal(false)}
      >
        <Pressable 
          style={styles.modalOverlay} 
          onPress={(e) => {
            if (e.target === e.currentTarget) {
              setShowSortModal(false);
            }
          }}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sort By</Text>
            {['Latest', 'Price Low to High', 'Price High to Low', 'Area Low to High', 'Area High to Low'].map((option, idx) => (
              <TouchableOpacity 
                key={idx} 
                style={styles.modalOption} 
                onPress={() => { 
                  setSortFilter({ sort: option }); 
                  setShowSortModal(false); 
                }}
              >
                <Text>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Filter Modal */}
      <Modal 
        visible={showFilterModal} 
        transparent 
        animationType="slide"
        onRequestClose={() => setShowFilterModal(false)}
      >
        <Pressable 
          style={styles.modalOverlay} 
          onPress={(e) => {
            if (e.target === e.currentTarget) {
              setShowFilterModal(false);
            }
          }}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filters</Text>
              <TouchableOpacity onPress={() => setShowFilterModal(false)}>
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>
            <ScrollView>
              <Text style={styles.sectionTitle}>Budget</Text>
              {['Under ₹10L', '₹10L - ₹50L', '₹50L - ₹1Cr', '₹1Cr - ₹2Cr', 'Above ₹2Cr'].map((label, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={styles.filterChip} 
                  onPress={() => { 
                    applyBudget(['under10L', '10L50L', '50L1Cr', '1Cr2Cr', 'above2Cr'][idx]); 
                  }}
                >
                  <Text>{label}</Text>
                </TouchableOpacity>
              ))}

              <Text style={styles.sectionTitle}>Distance</Text>
              {['Within 5 km', 'Within 10 km', 'Within 20 km'].map((label, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={styles.filterChip} 
                  onPress={() => { 
                    applyDistance(['5km', '10km', '20km'][idx]); 
                  }}
                >
                  <Text>{label}</Text>
                </TouchableOpacity>
              ))}

              <Text style={styles.sectionTitle}>BHK</Text>
              {['1BHK', '2BHK', '3BHK', '4BHK'].map((bhk, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={styles.filterChip} 
                  onPress={() => { 
                    applyBHK(bhk); 
                  }}
                >
                  <Text>{bhk}</Text>
                </TouchableOpacity>
              ))}

              <Text style={styles.sectionTitle}>Property Type</Text>
              {['Flat', 'Independent House', 'Villa', 'Plot/Land', 'Commercial'].map((ptype, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={styles.filterChip} 
                  onPress={() => { 
                    applyPropertyType(ptype); 
                  }}
                >
                  <Text>{ptype}</Text>
                </TouchableOpacity>
              ))}

              <Text style={styles.sectionTitle}>Location</Text>
              <TextInput
                placeholder="Search location..."
                style={styles.locationInput}
                onChangeText={(text) => applyLocation(text)}
                onSubmitEditing={() => setShowFilterModal(false)}
              />
              {['Sector 62', 'Sector 75', 'Sector 150', 'Greater Noida West', 'Sector 137', 'Dwarka Expressway', 'Golf Course Road'].map((loc, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={styles.filterChip} 
                  onPress={() => { 
                    applyLocation(loc); 
                  }}
                >
                  <Text>{loc}</Text>
                </TouchableOpacity>
              ))}

              <TouchableOpacity style={styles.clearBtn} onPress={clearAllFilters}>
                <Text style={styles.clearText}>Clear All</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

// TopNav component
function TopNav({ onBack, title }) {
  return (
    <View style={styles.topNav}>
      <TouchableOpacity onPress={onBack}>
        <Ionicons name="arrow-back" size={24} color="black" />     
      </TouchableOpacity>
      <View style={{ flex: 1, marginHorizontal: 12 }}>
        <Text style={{ fontWeight: '700', textAlign: 'center' }}>{title}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topNav: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: '#f1f1f1' 
  },
  card: { 
    backgroundColor: '#fff', 
    borderRadius: 12, 
    marginBottom: 12, 
    overflow: 'hidden', 
    elevation: 2 
  },
  cardImage: { width: '100%', height: 160, backgroundColor: '#ddd' },
  filterRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 12, 
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  filterBtn: { 
    backgroundColor: '#f5f5f5', 
    padding: 10, 
    borderRadius: 8, 
    marginRight: 8 
  },
  filterChipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0f7fa',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  filterTag: { 
    fontSize: 12,
  },
  crossButton: {
    fontSize: 14,
    color: '#d32f2f',
    marginLeft: 4,
  },
  modalOverlay: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0,0,0,0.5)' 
  },
  modalContent: { 
    backgroundColor: '#fff', 
    width: '90%', 
    maxHeight: '80%', 
    borderRadius: 12, 
    padding: 20 
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: { 
    fontSize: 18, 
    fontWeight: '700' 
  },
  closeText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: '600', 
    marginTop: 16, 
    marginBottom: 8 
  },
  modalOption: { 
    paddingVertical: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  filterChip: { 
    backgroundColor: '#f0f0f0', 
    padding: 10, 
    borderRadius: 20, 
    marginRight: 8, 
    marginBottom: 8,
    alignItems: 'center' 
  },
  locationInput: { 
    backgroundColor: '#f5f5f5', 
    padding: 10, 
    borderRadius: 8, 
    marginBottom: 8 
  },
  clearBtn: { 
    backgroundColor: '#ffdddd', 
    padding: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginTop: 12 
  },
  clearText: { color: '#d32f2f', fontWeight: '600' },
});