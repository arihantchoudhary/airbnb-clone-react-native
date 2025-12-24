import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';

const InboxPage = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Inbox</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Ionicons name="chatbubbles-outline" size={80} color={Colors.grey} />
        <Text style={styles.title}>No Messages Yet</Text>
        <Text style={styles.subtitle}>
          When someone contacts you about your wishlists or sends you a message, it will appear
          here.
        </Text>

        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Ionicons name="mail-outline" size={24} color={Colors.primary} />
            <Text style={styles.featureText}>Receive gift suggestions</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="notifications-outline" size={24} color={Colors.primary} />
            <Text style={styles.featureText}>Get notified when items are purchased</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="people-outline" size={24} color={Colors.primary} />
            <Text style={styles.featureText}>Chat with friends and family</Text>
          </View>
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
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.grey,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'mon-b',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  title: {
    fontSize: 24,
    fontFamily: 'mon-b',
    marginTop: 20,
    marginBottom: 10,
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
    width: '100%',
    gap: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 12,
  },
  featureText: {
    fontSize: 16,
    fontFamily: 'mon-sb',
    flex: 1,
  },
  comingSoon: {
    fontSize: 14,
    fontFamily: 'mon-b',
    color: Colors.primary,
    marginTop: 30,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default InboxPage;
