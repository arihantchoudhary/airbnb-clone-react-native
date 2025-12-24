import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
  Linking,
} from 'react-native';
import React, { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import Colors from '@/constants/Colors';
import { createItem } from '@/services/database/wishlistDb';

const AddItemModal = () => {
  const { listId } = useLocalSearchParams();
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [cost, setCost] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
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
      aspect: [1, 1],
      quality: 0.75,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUrl(result.assets[0].uri);
    }
  };

  const testLink = () => {
    if (!linkUrl) {
      Alert.alert('No Link', 'Please enter a URL first');
      return;
    }

    Linking.canOpenURL(linkUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(linkUrl);
        } else {
          Alert.alert('Invalid URL', 'The URL you entered is not valid');
        }
      })
      .catch(() => {
        Alert.alert('Error', 'Failed to open URL');
      });
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Name required', 'Please enter a name for the item');
      return;
    }

    if (!listId) {
      Alert.alert('Error', 'Invalid wishlist');
      return;
    }

    try {
      setLoading(true);
      const parsedCost = cost.trim() ? parseFloat(cost) : null;

      await createItem({
        list_id: parseInt(listId as string),
        name: name.trim(),
        description: description.trim() || null,
        cost: parsedCost,
        link_url: linkUrl.trim() || null,
        image_url: imageUrl || null,
        completed: false,
      });

      Alert.alert('Success', 'Item added successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      console.error('Error creating item:', error);
      Alert.alert('Error', 'Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Add Item to Wishlist</Text>

      <View style={styles.imageSection}>
        <Text style={styles.label}>Item Image (Optional)</Text>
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
        <Text style={styles.label}>Item Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Wireless Headphones, Blue Sweater"
          value={name}
          onChangeText={setName}
          maxLength={100}
        />
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.label}>Description (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Add details like size, color, brand, etc."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          maxLength={500}
        />
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.label}>Price (Optional)</Text>
        <View style={styles.priceInput}>
          <Text style={styles.currencySymbol}>$</Text>
          <TextInput
            style={[styles.input, styles.priceInputField]}
            placeholder="0.00"
            value={cost}
            onChangeText={setCost}
            keyboardType="decimal-pad"
            maxLength={10}
          />
        </View>
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.label}>Product Link (Optional)</Text>
        <View style={styles.linkInputContainer}>
          <TextInput
            style={[styles.input, styles.linkInput]}
            placeholder="https://example.com/product"
            value={linkUrl}
            onChangeText={setLinkUrl}
            keyboardType="url"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {linkUrl.trim() && (
            <TouchableOpacity style={styles.testLinkButton} onPress={testLink}>
              <Ionicons name="open-outline" size={20} color={Colors.primary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.saveButton, loading && styles.saveButtonDisabled]}
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.saveButtonText}>
          {loading ? 'Adding...' : 'Add to Wishlist'}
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
    height: 150,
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
    height: 150,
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
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  priceInput: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    position: 'absolute',
    left: 12,
    fontSize: 16,
    fontFamily: 'mon-sb',
    color: Colors.grey,
    zIndex: 1,
  },
  priceInputField: {
    flex: 1,
    paddingLeft: 28,
  },
  linkInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  linkInput: {
    flex: 1,
  },
  testLinkButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.grey,
    borderRadius: 8,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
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

export default AddItemModal;
