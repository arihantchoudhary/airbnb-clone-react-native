import {
  View,
  Text,
  Button,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { defaultStyles } from '@/constants/Styles';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { Link, useRouter, useFocusEffect } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { getAllLists, getItemsByListId } from '@/services/database/wishlistDb';
import { List } from '@/types/wishlist';

const Page = () => {
  const { signOut, isSignedIn, userId } = useAuth();
  const { user } = useUser();
  const router = useRouter();
  const [firstName, setFirstName] = useState(user?.firstName);
  const [lastName, setLastName] = useState(user?.lastName);
  const [email, setEmail] = useState(user?.emailAddresses[0].emailAddress);
  const [edit, setEdit] = useState(false);
  const [wishlists, setWishlists] = useState<List[]>([]);
  const [loading, setLoading] = useState(false);

  // Load user data on mount
  useEffect(() => {
    if (!user) {
      return;
    }

    setFirstName(user.firstName);
    setLastName(user.lastName);
    setEmail(user.emailAddresses[0].emailAddress);
  }, [user]);

  // Load wishlists
  const loadWishlists = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const lists = await getAllLists(userId);
      setWishlists(lists);
    } catch (error) {
      console.error('Error loading wishlists:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWishlists();
  }, [userId]);

  // Reload wishlists when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadWishlists();
    }, [userId])
  );

  // Update Clerk user data
  const onSaveUser = async () => {
    try {
      await user?.update({
        firstName: firstName!,
        lastName: lastName!,
      });
    } catch (error) {
      console.log(error);
    } finally {
      setEdit(false);
    }
  };

  // Capture image from camera roll
  // Upload to Clerk as avatar
  const onCaptureImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.75,
      base64: true,
    });

    if (!result.canceled) {
      const base64 = `data:image/png;base64,${result.assets[0].base64}`;
      user?.setProfileImage({
        file: base64,
      });
    }
  };

  return (
    <SafeAreaView style={defaultStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Text style={styles.header}>Profile</Text>
          <Ionicons name="notifications-outline" size={26} />
        </View>

        {user && (
          <View style={styles.card}>
            <TouchableOpacity onPress={onCaptureImage}>
              <Image source={{ uri: user?.imageUrl }} style={styles.avatar} />
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {!edit && (
                <View style={styles.editRow}>
                  <Text style={{ fontFamily: 'mon-b', fontSize: 22 }}>
                    {firstName} {lastName}
                  </Text>
                  <TouchableOpacity onPress={() => setEdit(true)}>
                    <Ionicons name="create-outline" size={24} color={Colors.dark} />
                  </TouchableOpacity>
                </View>
              )}
              {edit && (
                <View style={styles.editRow}>
                  <TextInput
                    placeholder="First Name"
                    value={firstName || ''}
                    onChangeText={setFirstName}
                    style={[defaultStyles.inputField, { width: 100 }]}
                  />
                  <TextInput
                    placeholder="Last Name"
                    value={lastName || ''}
                    onChangeText={setLastName}
                    style={[defaultStyles.inputField, { width: 100 }]}
                  />
                  <TouchableOpacity onPress={onSaveUser}>
                    <Ionicons name="checkmark-outline" size={24} color={Colors.dark} />
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <Text>{email}</Text>
            <Text>Since {user?.createdAt!.toLocaleDateString()}</Text>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Wishlists</Text>
            <TouchableOpacity
              style={styles.addWishButton}
              onPress={() => router.push('/(modals)/add-list')}
            >
              <Ionicons name="add-circle" size={28} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          {wishlists.length === 0 && !loading && (
            <View style={styles.emptyWishlists}>
              <Ionicons name="gift-outline" size={48} color={Colors.grey} />
              <Text style={styles.emptyText}>No wishlists yet</Text>
              <TouchableOpacity
                style={styles.createFirstButton}
                onPress={() => router.push('/(modals)/add-list')}
              >
                <Text style={styles.createFirstButtonText}>Create Your First Wishlist</Text>
              </TouchableOpacity>
            </View>
          )}

          {wishlists.slice(0, 3).map((wishlist) => (
            <TouchableOpacity
              key={wishlist.id}
              style={styles.wishlistCard}
              onPress={() => router.push(`/wishlist/${wishlist.id}`)}
            >
              <View style={styles.wishlistCardContent}>
                {wishlist.image_url ? (
                  <Image source={{ uri: wishlist.image_url }} style={styles.wishlistThumb} />
                ) : (
                  <View style={[styles.wishlistThumb, styles.wishlistThumbPlaceholder]}>
                    <Ionicons name="gift" size={24} color={Colors.grey} />
                  </View>
                )}
                <View style={styles.wishlistInfo}>
                  <Text style={styles.wishlistName}>{wishlist.name}</Text>
                  <View style={styles.wishlistMeta}>
                    <Ionicons
                      name={wishlist.privacy_type === 1 ? 'globe-outline' : 'lock-closed-outline'}
                      size={12}
                      color={Colors.grey}
                    />
                    <Text style={styles.wishlistMetaText}>
                      {wishlist.privacy_type === 1 ? 'Public' : 'Private'}
                    </Text>
                  </View>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.grey} />
            </TouchableOpacity>
          ))}

          {wishlists.length > 3 && (
            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={() => router.push('/(tabs)/whishlists')}
            >
              <Text style={styles.viewAllText}>
                View All {wishlists.length} Wishlists
              </Text>
              <Ionicons name="arrow-forward" size={16} color={Colors.primary} />
            </TouchableOpacity>
          )}

          {wishlists.length > 0 && wishlists.length <= 3 && (
            <TouchableOpacity
              style={styles.viewAllButton}
              onPress={() => router.push('/(tabs)/whishlists')}
            >
              <Text style={styles.viewAllText}>View All Wishlists</Text>
              <Ionicons name="arrow-forward" size={16} color={Colors.primary} />
            </TouchableOpacity>
          )}
        </View>

        {isSignedIn && (
          <View style={styles.logoutContainer}>
            <Button title="Log Out" onPress={() => signOut()} color={Colors.dark} />
          </View>
        )}
        {!isSignedIn && (
          <Link href={'/(modals)/login'} asChild>
            <Button title="Log In" color={Colors.dark} />
          </Link>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 24,
  },
  header: {
    fontFamily: 'mon-b',
    fontSize: 24,
  },
  card: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    marginHorizontal: 24,
    marginTop: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: {
      width: 1,
      height: 2,
    },
    alignItems: 'center',
    gap: 14,
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.grey,
  },
  editRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  section: {
    marginHorizontal: 24,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'mon-b',
    fontSize: 22,
  },
  addWishButton: {
    padding: 4,
  },
  emptyWishlists: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyText: {
    fontFamily: 'mon',
    fontSize: 16,
    color: Colors.grey,
    marginTop: 12,
    marginBottom: 20,
  },
  createFirstButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  createFirstButtonText: {
    color: '#fff',
    fontFamily: 'mon-sb',
    fontSize: 14,
  },
  wishlistCard: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },
  },
  wishlistCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  wishlistThumb: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  wishlistThumbPlaceholder: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  wishlistInfo: {
    flex: 1,
  },
  wishlistName: {
    fontFamily: 'mon-sb',
    fontSize: 16,
    marginBottom: 4,
  },
  wishlistMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  wishlistMetaText: {
    fontFamily: 'mon',
    fontSize: 12,
    color: Colors.grey,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    marginTop: 8,
  },
  viewAllText: {
    fontFamily: 'mon-sb',
    fontSize: 14,
    color: Colors.primary,
  },
  logoutContainer: {
    marginHorizontal: 24,
    marginTop: 32,
    marginBottom: 24,
  },
});

export default Page;
