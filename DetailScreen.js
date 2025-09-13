import React, { useRef, useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
  Animated,
  ScrollView,
  Modal,
  TextInput,
  Platform,
  Alert,
  Share,
  Linking,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = 300;

function getSampleProperty() {
  return {
    id: 'T82984932',
    breadcrumb: 'Home › Property in Noida › Flat › Sunworld Arista',
    title: '2 BHK Luxury Flat in Sunworld Arista',
    postedOn: 'Posted on Sep 10, 2025',
    verified: true,
    price: '₹1.2 Cr',
    pricePerSqft: '₹15,000',
    emiEstimate: '₹76,500/month',
    estimatedLoanAmount: '9600000',
    defaultInterestRate: '8.0',
    defaultTenureYears: '20',
    beds: 2,
    baths: 2,
    type: 'Flat/Apartment for Resale',
    tags: ['Ready To Move', 'Fully Furnished', 'RERA Certified', 'Premium Location'],
    address: 'Sunworld Arista, Sector 168, Noida, Uttar Pradesh',
    superBuiltUp: '1150 sq.ft',
    superBuiltUpSqM: '106.84 sq.m',
    builtUp: '1000 sq.ft',
    carpet: '850 sq.ft',
    floorInfo: '15 out of 32 Floors',
    ownership: 'Freehold',
    facing: 'North-East',
    images: [
      'https://picsum.photos/900/600?random=201',
      'https://picsum.photos/900/600?random=202',
      'https://picsum.photos/900/600?random=203',
      'https://picsum.photos/900/600?random=204',
      'https://picsum.photos/900/600?random=205',
      'https://picsum.photos/900/600?random=206',
    ],
    about: 'Sunworld Arista offers a luxurious living experience in the heart of Sector 168, Noida. This upscale residential project features modern architecture, premium amenities, and excellent connectivity to major hubs. Ideal for families seeking comfort and convenience.',
    highlights: [
      'Spacious Interiors with Premium Finishes',
      '24/7 Security with CCTV Surveillance',
      'Vaastu Compliant Design',
      'Natural Light and Ventilation',
    ],
    society: {
      name: 'Sunworld Arista',
      logo: 'https://picsum.photos/80/80?random=301',
      summary: 'A premium residential project with lush green landscapes, modern amenities, and a vibrant community.',
    },
    societyHighlights: [
      '5 Acres of Central Green Space',
      'Exclusive Clubhouse with Pool',
      'Multi-tier Security System',
      'Dedicated Children’s Play Area',
    ],
    facilities: [
      { name: 'Reserved Parking', icon: 'local-parking' },
      { name: 'Lift(s)', icon: 'elevator' },
      { name: 'Security Personnel', icon: 'security' },
      { name: 'Water Storage', icon: 'water-drop' },
      { name: '24/7 Power Backup', icon: 'bolt' },
      { name: 'Gymnasium', icon: 'fitness-center' },
    ],
    otherFacilities: [
      { name: 'Fire Alarm System', icon: 'alarm-on' },
      { name: 'Visitor Parking', icon: 'local-parking' },
      { name: 'Intercom Facility', icon: 'phone' },
      { name: 'Rainwater Harvesting', icon: 'water' },
    ],
    furnishings: [
      { name: '2 Geysers', icon: 'water' },
      { name: '1 Modular Kitchen', icon: 'kitchen' },
      { name: '5 Fans', icon: 'mode-fan' },
      { name: '10 Lights', icon: 'lightbulb' },
      { name: '2 Wardrobes', icon: 'closet' },
      { name: 'Curtains', icon: 'blinds' },
    ],
    media: {
      'Walkthrough': { url: 'https://picsum.photos/300/200?tour=1', count: 1 },
      'Bedroom': { url: 'https://picsum.photos/300/200?tour=2', count: 3 },
      'Living Room': { url: 'https://picsum.photos/300/200?tour=3', count: 2 },
      'Society Amenities': { url: 'https://picsum.photos/300/200?tour=4', count: 5 },
      'Balcony View': { url: 'https://picsum.photos/300/200?tour=5', count: 2 },
    },
    nearbyPlaces: [
      { name: 'Shiv Nadar School', icon: 'school' },
      { name: 'Felix Hospital', icon: 'local-hospital' },
      { name: 'Metro Station Sector 143', icon: 'subway' },
      { name: 'DLF Mall of India', icon: 'store' },
      { name: 'Advant Navis Business Park', icon: 'business' },
    ],
    dealer: {
      name: 'Anil Sharma',
      logo: 'https://picsum.photos/80/80?random=401',
      phone: '+919876543210',
      about: 'Anil Sharma is a trusted real estate agent with over 15 years of experience in Noida’s property market. Specializing in premium residential properties, he ensures a seamless buying experience.',
      tagline: 'Your Trusted Real Estate Partner',
    },
    priceTrends: {
      avgRate: '₹15,000',
      data: [14000, 14500, 15000, 15500, 16000],
      labels: ['2021', '2022', '2023', '2024', '2025'],
    },
    locality: {
      summary: 'Sector 168, Noida is a premium residential area with excellent connectivity via metro and expressways. It’s close to top schools, hospitals, and commercial hubs.',
      rating: 4.5,
      totalReviews: 120,
      topMentions: ['Excellent Connectivity', 'Safe Neighborhood', 'Proximity to Schools'],
    },
    reviews: [
      { user: 'Priya', when: '1w ago', text: 'Amazing locality with great amenities and connectivity.' },
      { user: 'Rahul', when: '3mo ago', text: 'Very family-friendly with good schools nearby.' },
      { user: 'Neha', when: '6mo ago', text: 'The metro station makes commuting easy.' },
    ],
    similar: [
      { id: 's1', title: '3 BHK in Surya Homes', price: '₹1.8 Cr', img: 'https://picsum.photos/300/200?random=501' },
      { id: 's2', title: '2 BHK in Lotus Greens', price: '₹1.1 Cr', img: 'https://picsum.photos/300/200?random=502' },
      { id: 's3', title: '3 BHK in ATS Village', price: '₹1.9 Cr', img: 'https://picsum.photos/300/200?random=503' },
    ],
    articles: [
      { image: 'https://picsum.photos/200/150?article=1', title: 'Why Noida is the Next Real Estate Hub', date: 'Sep 5, 2025' },
      { image: 'https://picsum.photos/200/150?article=2', title: 'Tips for Buying Your First Home', date: 'Aug 20, 2025' },
      { image: 'https://picsum.photos/200/150?article=3', title: 'Understanding Home Loans in 2025', date: 'Aug 15, 2025' },
    ],
    floorPlans: [
      'https://picsum.photos/300/200?floor=1',
      'https://picsum.photos/300/200?floor=2',
      'https://picsum.photos/300/200?floor=3',
    ],
    latitude: 28.5897,
    longitude: 77.0662,
    shareUrl: 'https://yourapp.example/property/T82984932',
  };
}

function DetailScreen({ navigation }) {
  // Always use dummy data
  const property = getSampleProperty();
  console.log('DetailScreen property:', property);
  const images = property.images || getSampleProperty().images;
  const scrollX = useRef(new Animated.Value(0)).current;
  const [activeImage, setActiveImage] = useState(0);
  const imageRef = useRef(null);
  const [activeTab, setActiveTab] = useState('Overview');
  const [emiVisible, setEmiVisible] = useState(false);
  const [loanAmount, setLoanAmount] = useState(property.estimatedLoanAmount || '8000000');
  const [interestRate, setInterestRate] = useState(property.defaultInterestRate || '8.0');
  const [tenureYears, setTenureYears] = useState(property.defaultTenureYears || '20');
  const [calculatedEmi, setCalculatedEmi] = useState(null);
  const [visitVisible, setVisitVisible] = useState(false);
  const [visitDate, setVisitDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [viewerVisible, setViewerVisible] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);

  useEffect(() => {
    const listener = scrollX.addListener(({ value }) => {
      const ix = Math.round(value / width);
      setActiveImage(ix);
    });
    return () => scrollX.removeListener(listener);
  }, [scrollX]);

  const handleShare = async () => {
    try {
      const shareText = `${property.title} - ${property.price}\n${property.address}\nView on PropTech: ${property.shareUrl}`;
      await Share.share({ message: shareText });
    } catch (err) {
      console.warn(err);
    }
  };

  const handleCall = (phone = property.dealer?.phone) => {
    if (!phone) return Alert.alert('No phone', 'Agent phone number is not available');
    const url = `tel:${phone}`;
    Linking.openURL(url).catch(() => Alert.alert('Error', 'Could not open phone dialer.'));
  };

  const handleWhatsApp = (phone = property.dealer?.phone) => {
    if (!phone) return Alert.alert('No phone', 'Agent phone number is not available');
    const url = `https://wa.me/${phone.replace(/[+\s-]/g, '')}`;
    Linking.openURL(url).catch(() => Alert.alert('Error', 'Could not open WhatsApp.'));
  };

  function computeEmi(P, annualRate, years) {
    const principal = Number(P);
    const r = Number(annualRate) / 12 / 100;
    const n = Number(years) * 12;
    if (!principal || !r || !n) return 0;
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  }

  function onCalculateEmi() {
    const emi = computeEmi(Number(loanAmount), Number(interestRate), Number(tenureYears));
    setCalculatedEmi(emi);
  }

  function onScheduleVisitConfirm() {
    setVisitVisible(false);
    Alert.alert('Visit Scheduled', `Visit scheduled for ${visitDate.toLocaleString()}`);
  }

  function renderImage({ item, index }) {
    return (
      <TouchableOpacity activeOpacity={0.9} onPress={() => { setViewerIndex(index); setViewerVisible(true); }}>
        <Image source={{ uri: item }} style={styles.headerImage} />
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.headerWrap}>
        <Animated.FlatList
          ref={imageRef}
          data={images}
          keyExtractor={(i, idx) => String(idx)}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          renderItem={renderImage}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
        />
        <View style={styles.headerOverlay}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={{ flex: 1, paddingLeft: 12 }}>
            <Text style={styles.breadcrumbText} numberOfLines={1}>{property.breadcrumb}</Text>
            <Text style={styles.headerTitle} numberOfLines={1}>{property.title}</Text>
          </View>
          {property.verified && (
            <View style={styles.verifiedPill}>
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          )}
        </View>
        <View style={styles.dotsWrap} pointerEvents="none">
          {images.map((_, i) => (
            <View key={i} style={[styles.dot, i === activeImage && styles.dotActive]} />
          ))}
        </View>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.cardContainer}>
          <View style={styles.priceCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.postedText}>{property.postedOn}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
                <Text style={styles.priceText}>{property.price}</Text>
                <Text style={styles.pricePerSqftText}>@ {property.pricePerSqft}/sq.ft.</Text>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 12, gap: 16 }}>
                <Text style={styles.specText}>{property.beds} BHK</Text>
                <Text style={styles.specText}>{property.baths} Baths</Text>
                <Text style={styles.specText}>{property.type}</Text>
              </View>
              <View style={styles.tagsContainer}>
                {property.tags.map((tag, index) => (
                  <View key={index} style={styles.tagPill}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
              <Text style={styles.addressText}>{property.address}</Text>
            </View>
            <View style={{ alignItems: 'flex-end', justifyContent: 'center' }}>
              <Text style={styles.emiLabel}>Estimated EMI</Text>
              <Text style={styles.emiValue}>{property.emiEstimate}</Text>
              <TouchableOpacity onPress={() => { setEmiVisible(true); onCalculateEmi(); }} style={styles.emiButton}>
                <Text style={styles.emiButtonText}>View EMI</Text>
              </TouchableOpacity>
            </View>
          </View>
          <ActionsRow
            property={property}
            onContact={() => handleCall()}
            onWhatsApp={() => handleWhatsApp()}
            onShare={() => handleShare()}
            onSchedule={() => setVisitVisible(true)}
          />
        </View>
        <View style={styles.tabButtonsWrap}>
          {['Overview', 'Highlights', 'Property Details', 'Photos', 'Facilities', 'Seller', 'Compare Properties', 'Locality', 'Articles'].map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tabBtn, activeTab === t && styles.tabBtnActive]}
              onPress={() => setActiveTab(t)}
            >
              <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.tabContent}>
          {activeTab === 'Overview' && <OverviewTab property={property} />}
          {activeTab === 'Highlights' && <HighlightsTab property={property} />}
          {activeTab === 'Property Details' && <PropertyDetailsTab property={property} />}
          {activeTab === 'Photos' && <PhotosTab property={property} />}
          {activeTab === 'Facilities' && <FacilitiesTab property={property} />}
          {activeTab === 'Seller' && <DealerTab property={property} onCall={handleCall} onWhatsApp={handleWhatsApp} />}
          {activeTab === 'Compare Properties' && <ComparePropertiesTab property={property} />}
          {activeTab === 'Locality' && <LocalityTab property={property} />}
          {activeTab === 'Articles' && <ArticlesTab property={property} />}
        </View>
      </ScrollView>
      <View style={styles.bottomBarWrap}>
        <View style={styles.bottomBar}>
          <TouchableOpacity style={[styles.ctaBtn, styles.callBtn]} onPress={() => handleCall()}>
            <Ionicons name="call-outline" size={20} color="#fff" />
            <Text style={styles.ctaText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.ctaBtn, styles.whatsappBtn]} onPress={() => handleWhatsApp()}>
            <Ionicons name="logo-whatsapp" size={20} color="#fff" />
            <Text style={styles.ctaText}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.ctaBtn, styles.shareBtn]} onPress={() => handleShare()}>
            <Ionicons name="share-social" size={20} color="#fff" />
            <Text style={styles.ctaText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Modal visible={emiVisible} transparent animationType="slide" onRequestClose={() => setEmiVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>EMI Calculator</Text>
            <Text style={styles.inputLabel}>Loan Amount (₹)</Text>
            <TextInput
              value={String(loanAmount)}
              onChangeText={setLoanAmount}
              keyboardType="numeric"
              style={styles.input}
            />
            <Text style={styles.inputLabel}>Interest Rate (annual %)</Text>
            <TextInput
              value={String(interestRate)}
              onChangeText={setInterestRate}
              keyboardType="numeric"
              style={styles.input}
            />
            <Text style={styles.inputLabel}>Tenure (years)</Text>
            <TextInput
              value={String(tenureYears)}
              onChangeText={setTenureYears}
              keyboardType="numeric"
              style={styles.input}
            />
            <View style={styles.modalButtonRow}>
              <TouchableOpacity onPress={onCalculateEmi} style={styles.modalBtn}>
                <Text style={styles.modalBtnText}>Calculate</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => { setCalculatedEmi(null); setEmiVisible(false); }}
                style={[styles.modalBtn, styles.modalCloseBtn]}
              >
                <Text style={styles.modalBtnText}>Close</Text>
              </TouchableOpacity>
            </View>
            {calculatedEmi !== null && (
              <Text style={styles.emiResult}>EMI: ₹ {calculatedEmi.toLocaleString()}</Text>
            )}
          </View>
        </View>
      </Modal>
      <Modal visible={visitVisible} transparent animationType="slide" onRequestClose={() => setVisitVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Schedule a Visit</Text>
            <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.datePickerBtn}>
              <Text style={styles.datePickerText}>Select Date & Time: {visitDate.toLocaleString()}</Text>
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={visitDate}
                mode="datetime"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(e, d) => {
                  setShowDatePicker(Platform.OS === 'ios');
                  if (d) setVisitDate(d);
                }}
              />
            )}
            <View style={styles.modalButtonRow}>
              <TouchableOpacity onPress={onScheduleVisitConfirm} style={styles.modalBtn}>
                <Text style={styles.modalBtnText}>Confirm</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setVisitVisible(false)}
                style={[styles.modalBtn, styles.modalCloseBtn]}
              >
                <Text style={styles.modalBtnText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Modal visible={viewerVisible} transparent animationType="fade" onRequestClose={() => setViewerVisible(false)}>
        <View style={styles.imageViewer}>
          <Image source={{ uri: images[viewerIndex] }} style={styles.viewerImage} />
          <TouchableOpacity onPress={() => setViewerVisible(false)} style={styles.closeViewerBtn}>
            <Ionicons name="close" size={30} color="#fff" />
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function ActionsRow({ onContact, onWhatsApp, onShare, onSchedule }) {
  const [saved, setSaved] = useState(false);
  return (
    <View style={styles.actionsRow}>
      <TouchableOpacity style={styles.actionBtn} onPress={() => setSaved(!saved)}>
        <Ionicons name={saved ? 'heart' : 'heart-outline'} size={20} color={saved ? '#e75475' : '#444'} />
        <Text style={styles.actionText}>{saved ? 'Shortlisted' : 'Shortlist'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.actionBtn, styles.contactBtn]} onPress={onContact}>
        <Ionicons name="call-outline" size={20} color="#1f6feb" />
        <Text style={[styles.actionText, styles.contactText]}>Contact Dealer FREE</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionBtn} onPress={onWhatsApp}>
        <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
        <Text style={styles.actionText}>WhatsApp</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionBtn} onPress={onShare}>
        <Ionicons name="share-social-outline" size={20} color="#444" />
        <Text style={styles.actionText}>Share</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionBtn} onPress={onSchedule}>
        <MaterialIcons name="event" size={20} color="#444" />
        <Text style={styles.actionText}>Visit</Text>
      </TouchableOpacity>
    </View>
  );
}

function OverviewTab({ property }) {
  console.log('OverviewTab property:', property);
  const aboutText = property?.about || getSampleProperty().about;
  const society = property?.society || getSampleProperty().society;
  const facilities = property?.facilities?.length ? property.facilities : getSampleProperty().facilities;

  return (
    <View>
      <Text style={styles.sectionTitle}>About Property</Text>
      <Text style={styles.sectionText}>{aboutText}</Text>
      <Text style={styles.sectionTitle}>Society</Text>
      <View style={styles.builderCard}>
        <Image source={{ uri: society.logo }} style={styles.builderLogo} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.builderName}>{society.name}</Text>
          <Text style={styles.builderSummary}>{society.summary}</Text>
        </View>
        <TouchableOpacity style={styles.viewProjectsBtn}>
          <Text style={styles.viewProjectsText}>View Project</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionTitle}>Essential Facilities</Text>
      <View style={styles.amenitiesGrid}>
        {facilities.map((f, i) => (
          <View key={i} style={styles.amenityItem}>
            <MaterialIcons name={f.icon} size={24} color="#1f6feb" />
            <Text style={styles.amenityText}>{f.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function HighlightsTab({ property }) {
  console.log('HighlightsTab property:', property);
  const highlights = property?.highlights?.length ? property.highlights : getSampleProperty().highlights;
  const societyHighlights = property?.societyHighlights?.length ? property.societyHighlights : getSampleProperty().societyHighlights;
  const societyName = property?.society?.name || getSampleProperty().society.name;

  return (
    <View>
      <Text style={styles.sectionTitle}>Key Highlights</Text>
      <View style={styles.twoColumnGrid}>
        <View style={styles.highlightsContainer}>
          <Text style={styles.highlightsTitle}>Property Highlights</Text>
          {highlights.map((h, i) => (
            <View key={i} style={styles.highlightRow}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#1f6feb" />
              <Text style={styles.highlightText}>{h}</Text>
            </View>
          ))}
        </View>
        <View style={styles.highlightsContainer}>
          <Text style={styles.highlightsTitle}>{societyName} Highlights</Text>
          {societyHighlights.map((h, i) => (
            <View key={i} style={styles.highlightRow}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#1f6feb" />
              <Text style={styles.highlightText}>{h}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function PropertyDetailsTab({ property }) {
  console.log('PropertyDetailsTab property:', property);
  const details = {
    beds: property?.beds || getSampleProperty().beds,
    baths: property?.baths || getSampleProperty().baths,
    ownership: property?.ownership || getSampleProperty().ownership,
    superBuiltUp: property?.superBuiltUp || getSampleProperty().superBuiltUp,
    superBuiltUpSqM: property?.superBuiltUpSqM || getSampleProperty().superBuiltUpSqM,
    floorInfo: property?.floorInfo || getSampleProperty().floorInfo,
    facing: property?.facing || getSampleProperty().facing,
  };

  return (
    <View>
      <Text style={styles.sectionTitle}>Property Details</Text>
      <View style={styles.detailsTable}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Layout</Text>
          <Text style={styles.detailValue}>{details.beds} BHK, {details.baths} Baths</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Ownership</Text>
          <Text style={styles.detailValue}>{details.ownership}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Super Built-up Area</Text>
          <Text style={styles.detailValue}>{details.superBuiltUp} ({details.superBuiltUpSqM})</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Floor Number</Text>
          <Text style={styles.detailValue}>{details.floorInfo}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Facing</Text>
          <Text style={styles.detailValue}>{details.facing}</Text>
        </View>
      </View>
    </View>
  );
}

function PhotosTab({ property }) {
  console.log('PhotosTab property:', property);
  const media = property?.media && Object.keys(property.media).length ? property.media : getSampleProperty().media;

  return (
    <View>
      <Text style={styles.sectionTitle}>Property Photos</Text>
      <View style={styles.mediaGrid}>
        {Object.entries(media).map(([key, value], index) => (
          <TouchableOpacity key={index} style={styles.mediaContainer}>
            <Image source={{ uri: value.url }} style={styles.mediaThumbnail} />
            <Text style={styles.mediaLabel}>{key}</Text>
            <Text style={styles.mediaCount}>{value.count} {value.count > 1 ? 'Photos' : 'Photo'}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

function FacilitiesTab({ property }) {
  console.log('FacilitiesTab property:', property);
  const facilities = property?.facilities?.length ? property.facilities : getSampleProperty().facilities;
  const otherFacilities = property?.otherFacilities?.length ? property.otherFacilities : getSampleProperty().otherFacilities;
  const furnishings = property?.furnishings?.length ? property.furnishings : getSampleProperty().furnishings;

  return (
    <View>
      <Text style={styles.sectionTitle}>Essential Facilities</Text>
      <View style={styles.amenitiesGrid}>
        {facilities.map((f, i) => (
          <View key={i} style={styles.amenityItem}>
            <MaterialIcons name={f.icon} size={24} color="#1f6feb" />
            <Text style={styles.amenityText}>{f.name}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Other Facilities</Text>
      <View style={styles.amenitiesGrid}>
        {otherFacilities.map((f, i) => (
          <View key={i} style={styles.amenityItem}>
            <MaterialIcons name={f.icon} size={24} color="#1f6feb" />
            <Text style={styles.amenityText}>{f.name}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Furnishings</Text>
      <View style={styles.amenitiesGrid}>
        {furnishings.map((f, i) => (
          <View key={i} style={styles.amenityItem}>
            <MaterialIcons name={f.icon} size={24} color="#1f6feb" />
            <Text style={styles.amenityText}>{f.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function DealerTab({ property, onCall, onWhatsApp }) {
  console.log('DealerTab property:', property);
  const dealer = property?.dealer || getSampleProperty().dealer;

  return (
    <View>
      <Text style={styles.sectionTitle}>Contact Dealer</Text>
      <View style={styles.dealerCard}>
        <Image source={{ uri: dealer.logo }} style={styles.dealerLogo} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.dealerName}>{dealer.name}</Text>
          <Text style={styles.dealerTagline}>{dealer.tagline}</Text>
          <Text style={styles.dealerPhone}>{dealer.phone}</Text>
        </View>
        <View style={{ justifyContent: 'center', gap: 8 }}>
          <TouchableOpacity style={styles.contactDealerBtn} onPress={() => onCall(dealer.phone)}>
            <Text style={styles.contactDealerText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.contactDealerBtn, styles.whatsappDealerBtn]}
            onPress={() => onWhatsApp(dealer.phone)}
          >
            <Text style={styles.contactDealerText}>WhatsApp</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.sectionTitle}>About Dealer</Text>
      <Text style={styles.sectionText}>{dealer.about}</Text>
    </View>
  );
}

function ComparePropertiesTab({ property }) {
  console.log('ComparePropertiesTab property:', property);
  const similar = property?.similar?.length ? property.similar : getSampleProperty().similar;

  return (
    <View>
      <Text style={styles.sectionTitle}>Compare with Similar Homes</Text>
      <FlatList
        horizontal
        data={similar}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.similarCard}>
            <Image source={{ uri: item.img }} style={styles.similarImg} />
            <Text numberOfLines={1} style={styles.similarTitle}>{item.title}</Text>
            <Text style={styles.similarPrice}>{item.price}</Text>
            <TouchableOpacity style={styles.enquireBtn}>
              <Text style={styles.enquireText}>Enquire</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <Text style={styles.sectionTitle}>Price Trends</Text>
      <PriceTrendsTab property={property} />
    </View>
  );
}

function PriceTrendsTab({ property }) {
  console.log('PriceTrendsTab property:', property);
  const priceTrends = property?.priceTrends || getSampleProperty().priceTrends;
  const data = priceTrends.data;
  const labels = priceTrends.labels;

  return (
    <View>
      <LineChart
        data={{ labels, datasets: [{ data }] }}
        width={width - 32}
        height={240}
        yAxisLabel="₹"
        chartConfig={{
          backgroundColor: '#ffffff',
          backgroundGradientFrom: '#ffffff',
          backgroundGradientTo: '#ffffff',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(31, 111, 235, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
          style: { borderRadius: 16 },
          propsForDots: { r: '6', strokeWidth: '2', stroke: '#1f6feb' },
        }}
        bezier
        style={styles.chart}
      />
    </View>
  );
}

function LocalityTab({ property }) {
  console.log('LocalityTab property:', property);
  const [MapView, setMapView] = useState(null);
  const [Marker, setMarker] = useState(null);
  const latitude = property?.latitude || getSampleProperty().latitude;
  const longitude = property?.longitude || getSampleProperty().longitude;
  const nearbyPlaces = property?.nearbyPlaces?.length ? property.nearbyPlaces : getSampleProperty().nearbyPlaces;

  useEffect(() => {
    const importMaps = async () => {
      try {
        const maps = await import('react-native-maps');
        setMapView(() => maps.default);
        setMarker(() => maps.Marker);
      } catch (e) {
        console.warn('react-native-maps not found. Skipping map render.');
      }
    };
    importMaps();
  }, []);

  return (
    <View>
      <Text style={styles.sectionTitle}>Locality Overview</Text>
      {MapView && Marker ? (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude,
            longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          provider="google"
        >
          <Marker coordinate={{ latitude, longitude }} />
        </MapView>
      ) : (
        <Text style={styles.sectionText}>Map view requires react-native-maps. Please install it to see the map.</Text>
      )}
      <Text style={styles.sectionTitle}>Nearby</Text>
      <View style={styles.nearbyGrid}>
        {nearbyPlaces.map((p, i) => (
          <View key={i} style={styles.nearbyPlace}>
            <MaterialIcons name={p.icon} size={24} color="#1f6feb" />
            <Text style={styles.nearbyPlaceText}>{p.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function ArticlesTab({ property }) {
  console.log('ArticlesTab property:', property);
  const articles = property?.articles?.length ? property.articles : getSampleProperty().articles;

  return (
    <View>
      <Text style={styles.sectionTitle}>Interesting Reads</Text>
      <FlatList
        horizontal
        data={articles}
        keyExtractor={(i, idx) => String(idx)}
        renderItem={({ item }) => (
          <View style={styles.articleCard}>
            <Image source={{ uri: item.image }} style={styles.articleImage} />
            <Text style={styles.articleTitle}>{item.title}</Text>
            <Text style={styles.articleDate}>{item.date}</Text>
          </View>
        )}
      />
      <Text style={styles.sectionTitle}>Are you finding us helpful?</Text>
      <View style={styles.feedbackContainer}>
        <TouchableOpacity style={styles.feedbackBtn}>
          <Text style={styles.feedbackIcon}>😊</Text>
          <Text style={styles.feedbackText}>Yes, Loving it</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.feedbackBtn}>
          <Text style={styles.feedbackIcon}>😔</Text>
          <Text style={styles.feedbackText}>No, Not really</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerWrap: {
    height: HEADER_HEIGHT,
    backgroundColor: '#e0e0e0',
    position: 'relative',
  },
  headerImage: {
    width,
    height: HEADER_HEIGHT,
    resizeMode: 'cover',
  },
  headerOverlay: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 12,
    borderRadius: 12,
  },
  backBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 20,
  },
  breadcrumbText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  verifiedPill: {
    backgroundColor: '#4caf50',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  verifiedText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  dotsWrap: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    flexDirection: 'row',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    marginRight: 8,
  },
  dotActive: {
    backgroundColor: '#1f6feb',
    width: 12,
  },
  cardContainer: {
    padding: 16,
  },
  priceCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  postedText: {
    color: '#666',
    fontSize: 12,
    fontWeight: '500',
  },
  priceText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1f6feb',
  },
  pricePerSqftText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 12,
    alignSelf: 'flex-end',
  },
  specText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 8,
  },
  tagPill: {
    backgroundColor: '#e0f7fa',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#006064',
  },
  addressText: {
    marginTop: 12,
    color: '#333',
    fontSize: 14,
    fontWeight: '500',
  },
  emiLabel: {
    color: '#666',
    fontSize: 12,
    fontWeight: '500',
  },
  emiValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginTop: 4,
  },
  emiButton: {
    marginTop: 12,
  },
  emiButtonText: {
    color: '#1f6feb',
    fontSize: 14,
    fontWeight: '600',
  },
  actionsRow: {
    flexDirection: 'row',
    marginTop: 16,
    flexWrap: 'wrap',
    gap: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  contactBtn: {
    backgroundColor: '#e3f2fd',
  },
  actionText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  contactText: {
    color: '#1f6feb',
    fontWeight: '700',
  },
  tabButtonsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    elevation: 2,
  },
  tabBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    minWidth: 100,
    alignItems: 'center',
  },
  tabBtnActive: {
    borderBottomWidth: 3,
    borderBottomColor: '#1f6feb',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  tabTextActive: {
    color: '#1f6feb',
    fontWeight: '700',
  },
  tabContent: {
    padding: 16,
    minHeight: 200,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
    marginTop: 16,
  },
  sectionText: {
    color: '#444',
    fontSize: 14,
    lineHeight: 22,
  },
  builderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  builderLogo: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  builderName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  builderSummary: {
    color: '#666',
    fontSize: 14,
    marginTop: 4,
  },
  viewProjectsBtn: {
    padding: 10,
  },
  viewProjectsText: {
    color: '#1f6feb',
    fontSize: 14,
    fontWeight: '600',
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  amenityItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  amenityText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  twoColumnGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  highlightsContainer: {
    width: '48%',
    backgroundColor: '#fafafa',
    padding: 16,
    borderRadius: 12,
  },
  highlightsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  highlightText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  detailsTable: {
    backgroundColor: '#fafafa',
    borderRadius: 12,
    padding: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  detailLabel: {
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  mediaContainer: {
    width: (width - 48) / 2,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mediaThumbnail: {
    width: '100%',
    height: 120,
    borderRadius: 12,
  },
  mediaLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 8,
  },
  mediaCount: {
    fontSize: 12,
    color: '#666',
  },
  nearbyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  nearbyPlace: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  nearbyPlaceText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  dealerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  dealerLogo: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  dealerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  dealerTagline: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  dealerPhone: {
    fontSize: 14,
    color: '#1f6feb',
    marginTop: 8,
  },
  contactDealerBtn: {
    backgroundColor: '#1f6feb',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  whatsappDealerBtn: {
    backgroundColor: '#25D366',
  },
  contactDealerText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  similarCard: {
    width: 180,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    elevation: 2,
    marginRight: 12,
  },
  similarImg: {
    width: '100%',
    height: 100,
    borderRadius: 8,
  },
  similarTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginTop: 8,
  },
  similarPrice: {
    fontSize: 14,
    color: '#1f6feb',
    marginTop: 4,
  },
  enquireBtn: {
    marginTop: 8,
    alignItems: 'center',
  },
  enquireText: {
    color: '#1f6feb',
    fontSize: 14,
    fontWeight: '600',
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },
  map: {
    height: 220,
    borderRadius: 12,
    marginVertical: 8,
  },
  articleCard: {
    width: 220,
    marginRight: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    overflow: 'hidden',
  },
  articleImage: {
    width: '100%',
    height: 120,
  },
  articleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    padding: 8,
  },
  articleDate: {
    fontSize: 12,
    color: '#666',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  feedbackContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  feedbackBtn: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
  },
  feedbackIcon: {
    fontSize: 32,
  },
  feedbackText: {
    color: '#1f6feb',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  bottomBarWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 16,
    paddingHorizontal: 16,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  ctaBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    elevation: 2,
  },
  callBtn: {
    backgroundColor: '#1f6feb',
  },
  whatsappBtn: {
    backgroundColor: '#25D366',
  },
  shareBtn: {
    backgroundColor: '#0288d1',
  },
  ctaText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 12,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    fontSize: 14,
  },
  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 12,
  },
  modalBtn: {
    flex: 1,
    backgroundColor: '#1f6feb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalCloseBtn: {
    backgroundColor: '#ccc',
  },
  modalBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  emiResult: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '700',
    color: '#1f6feb',
  },
  datePickerBtn: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#fafafa',
    borderRadius: 8,
  },
  datePickerText: {
    fontSize: 14,
    color: '#333',
  },
  imageViewer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewerImage: {
    width,
    height: height * 0.75,
    resizeMode: 'contain',
  },
  closeViewerBtn: {
    position: 'absolute',
    top: 40,
    right: 16,
  },
});

export default DetailScreen; 