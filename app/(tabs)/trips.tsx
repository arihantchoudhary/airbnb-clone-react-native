import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';

const DiscoverPage = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover Wishlists</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search" size={24} color={Colors.grey} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Ionicons name="compass-outline" size={80} color={Colors.grey} />
        <Text style={styles.title}>Find the Perfect Gift</Text>
        <Text style={styles.subtitle}>
          Discover wishlists from friends, family, and loved ones to find exactly what they want
        </Text>

        <View style={styles.featureList}>
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="people" size={32} color={Colors.primary} />
            </View>
            <Text style={styles.featureTitle}>Browse by Person</Text>
            <Text style={styles.featureDesc}>
              Find wishlists from people you know
            </Text>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="calendar" size={32} color={Colors.primary} />
            </View>
            <Text style={styles.featureTitle}>Upcoming Occasions</Text>
            <Text style={styles.featureDesc}>
              See birthdays, holidays, and special events
            </Text>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="star" size={32} color={Colors.primary} />
            </View>
            <Text style={styles.featureTitle}>Popular Wishes</Text>
            <Text style={styles.featureDesc}>
              Trending gift ideas and wishlists
            </Text>
          </View>
        </View>

        <View style={styles.ctaSection}>
          <Text style={styles.ctaText}>
            Share your profile link so friends can find your wishlist
          </Text>
          <TouchableOpacity style={styles.shareButton}>
            <Ionicons name="share-social" size={20} color="#fff" />
            <Text style={styles.shareButtonText}>Share My Profile</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.comingSoon}>Coming Soon!</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.grey,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'mon-b',
  },
  searchButton: {
    padding: 8,
  },
  content: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontFamily: 'mon-b',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'mon',
    color: Colors.grey,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  featureList: {
    gap: 16,
    marginBottom: 40,
  },
  featureCard: {
    backgroundColor: '#f9f9f9',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  featureIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  featureTitle: {
    fontSize: 18,
    fontFamily: 'mon-sb',
    marginBottom: 8,
  },
  featureDesc: {
    fontSize: 14,
    fontFamily: 'mon',
    color: Colors.grey,
    textAlign: 'center',
  },
  ctaSection: {
    backgroundColor: '#f0f8ff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  ctaText: {
    fontSize: 14,
    fontFamily: 'mon',
    color: Colors.grey,
    textAlign: 'center',
    marginBottom: 16,
  },
  shareButton: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    gap: 8,
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'mon-sb',
  },
  comingSoon: {
    fontSize: 14,
    fontFamily: 'mon-b',
    color: Colors.primary,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default DiscoverPage;
