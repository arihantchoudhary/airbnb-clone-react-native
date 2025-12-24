import { View, Text, StyleSheet, TouchableOpacity, Linking, Image } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';

const GiftStorePage = () => {
  const openAmazon = () => {
    const amazonUrl = 'https://www.amazon.com';
    Linking.canOpenURL(amazonUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(amazonUrl);
        }
      })
      .catch((err) => console.error('Error opening Amazon:', err));
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="storefront" size={80} color={Colors.primary} />
        <Text style={styles.title}>Gift Store</Text>
        <Text style={styles.subtitle}>Click the Amazon logo to start shopping for gifts</Text>

        <TouchableOpacity style={styles.amazonButton} onPress={openAmazon}>
          <View style={styles.amazonLogoContainer}>
            <Text style={styles.amazonLogo}>amazon</Text>
            <View style={styles.amazonSmile} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={openAmazon}>
          <Ionicons name="cart" size={24} color="#fff" />
          <Text style={styles.buttonText}>Shop on Amazon</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>
          Click the Amazon logo or button above to browse gifts
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  title: {
    fontSize: 32,
    fontFamily: 'mon-b',
    marginTop: 20,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: 'mon',
    color: Colors.grey,
    marginBottom: 40,
    textAlign: 'center',
  },
  amazonButton: {
    marginBottom: 24,
    padding: 20,
  },
  amazonLogoContainer: {
    position: 'relative',
  },
  amazonLogo: {
    fontSize: 72,
    fontFamily: 'mon-b',
    color: '#FF9900',
    letterSpacing: -2,
  },
  amazonSmile: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 15,
    height: 8,
    borderBottomWidth: 4,
    borderBottomColor: '#FF9900',
    borderStyle: 'solid',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'mon-sb',
  },
  hint: {
    fontSize: 14,
    fontFamily: 'mon',
    color: Colors.grey,
    textAlign: 'center',
    marginTop: 24,
    maxWidth: 300,
  },
});

export default GiftStorePage;
