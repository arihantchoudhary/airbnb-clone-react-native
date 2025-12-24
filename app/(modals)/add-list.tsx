import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
} from 'react-native';
import React, { useState } from 'react';
import { useAuth } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import Colors from '@/constants/Colors';
import { createList } from '@/services/database/wishlistDb';

const AddListModal = () => {
  const { userId } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [privacyType, setPrivacyType] = useState(1); // 1 = public, 2 = private
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera roll permissions');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.75,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUrl(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Name required', 'Please enter a name for your wishlist');
      return;
    }

    if (!userId) {
      Alert.alert('Error', 'You must be logged in to create a wishlist');
      return;
    }

    try {
      setLoading(true);
      await createList({
        name: name.trim(),
        image_url: imageUrl || null,
        created_by: userId,
        privacy_type: privacyType,
      });

      Alert.alert('Success', 'Wishlist created successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      console.error('Error creating list:', error);
      Alert.alert('Error', 'Failed to create wishlist');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Create New Wishlist</Text>

      <View style={styles.imageSection}>
        <Text style={styles.label}>Cover Image (Optional)</Text>
        {imageUrl ? (
          <View style={styles.imageContainer}>
            <Image source={{ uri: imageUrl }} style={styles.image} />
            <TouchableOpacity
              style={styles.removeImageButton}
              onPress={() => setImageUrl('')}
            >
              <Ionicons name="close-circle" size={28} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
            <Ionicons name="image-outline" size={40} color={Colors.grey} />
            <Text style={styles.imagePickerText}>Tap to select image</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.label}>Wishlist Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Birthday 2024, Holiday Gifts"
          value={name}
          onChangeText={setName}
          maxLength={50}
        />
      </View>

      <View style={styles.privacySection}>
        <Text style={styles.label}>Privacy</Text>
        <View style={styles.privacyOptions}>
          <TouchableOpacity
            style={[styles.privacyOption, privacyType === 1 && styles.privacyOptionActive]}
            onPress={() => setPrivacyType(1)}
          >
            <Ionicons
              name="globe-outline"
              size={24}
              color={privacyType === 1 ? Colors.primary : Colors.grey}
            />
            <Text
              style={[
                styles.privacyOptionText,
                privacyType === 1 && styles.privacyOptionTextActive,
              ]}
            >
              Public
            </Text>
            <Text style={styles.privacyOptionDesc}>Anyone can view</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.privacyOption, privacyType === 2 && styles.privacyOptionActive]}
            onPress={() => setPrivacyType(2)}
          >
            <Ionicons
              name="lock-closed-outline"
              size={24}
              color={privacyType === 2 ? Colors.primary : Colors.grey}
            />
            <Text
              style={[
                styles.privacyOptionText,
                privacyType === 2 && styles.privacyOptionTextActive,
              ]}
            >
              Private
            </Text>
            <Text style={styles.privacyOptionDesc}>Only you can view</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.saveButton, loading && styles.saveButtonDisabled]}
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.saveButtonText}>
          {loading ? 'Creating...' : 'Create Wishlist'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: 'mon-b',
    marginBottom: 24,
  },
  imageSection: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontFamily: 'mon-sb',
    marginBottom: 12,
  },
  imagePicker: {
    height: 200,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.grey,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  imagePickerText: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: 'mon',
    color: Colors.grey,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    height: 200,
    borderRadius: 12,
  },
  removeImageButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 14,
  },
  inputSection: {
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.grey,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    fontFamily: 'mon',
  },
  privacySection: {
    marginBottom: 32,
  },
  privacyOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  privacyOption: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.grey,
    alignItems: 'center',
  },
  privacyOptionActive: {
    borderColor: Colors.primary,
    backgroundColor: '#f0f8ff',
  },
  privacyOptionText: {
    fontSize: 16,
    fontFamily: 'mon-sb',
    marginTop: 8,
    color: '#000',
  },
  privacyOptionTextActive: {
    color: Colors.primary,
  },
  privacyOptionDesc: {
    fontSize: 12,
    fontFamily: 'mon',
    color: Colors.grey,
    marginTop: 4,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'mon-sb',
  },
});

export default AddListModal;
