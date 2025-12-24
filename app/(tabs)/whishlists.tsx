import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useAuth } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useFocusEffect } from 'expo-router';
import { List } from '@/types/wishlist';
import { getAllLists, deleteList } from '@/services/database/wishlistDb';
import Colors from '@/constants/Colors';

const WishlistsPage = () => {
  const { userId } = useAuth();
  const router = useRouter();
  const [lists, setLists] = useState<List[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLists = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const data = await getAllLists(userId);
      setLists(data);
    } catch (error) {
      console.error('Error loading lists:', error);
      Alert.alert('Error', 'Failed to load wishlists');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLists();
  }, [userId]);

  // Reload lists when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadLists();
    }, [userId])
  );

  const handleDeleteList = (listId: number, listName: string) => {
    Alert.alert(
      'Delete Wishlist',
      `Are you sure you want to delete "${listName}"? This will also delete all items in this list.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteList(listId);
              await loadLists();
            } catch (error) {
              console.error('Error deleting list:', error);
              Alert.alert('Error', 'Failed to delete wishlist');
            }
          },
        },
      ]
    );
  };

  const renderListItem = ({ item }: { item: List }) => (
    <TouchableOpacity
      style={styles.listItem}
      onPress={() => router.push(`/wishlist/${item.id}`)}
    >
      <View style={styles.listContent}>
        {item.image_url ? (
          <Image source={{ uri: item.image_url }} style={styles.listImage} />
        ) : (
          <View style={[styles.listImage, styles.placeholderImage]}>
            <Ionicons name="gift-outline" size={32} color={Colors.grey} />
          </View>
        )}
        <View style={styles.listInfo}>
          <Text style={styles.listName}>{item.name}</Text>
          <Text style={styles.listDate}>
            Created {new Date(item.created_on).toLocaleDateString()}
          </Text>
          <View style={styles.privacyBadge}>
            <Ionicons
              name={item.privacy_type === 1 ? 'globe-outline' : 'lock-closed-outline'}
              size={12}
              color={Colors.grey}
            />
            <Text style={styles.privacyText}>
              {item.privacy_type === 1 ? 'Public' : 'Private'}
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteList(item.id, item.name)}
      >
        <Ionicons name="trash-outline" size={20} color={Colors.primary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="gift-outline" size={80} color={Colors.grey} />
      <Text style={styles.emptyTitle}>No Wishlists Yet</Text>
      <Text style={styles.emptyText}>
        Create your first wishlist to start organizing your gift ideas
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Wishlists</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/(modals)/add-list')}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={lists}
        renderItem={renderListItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={lists.length === 0 ? styles.emptyContainer : styles.list}
        ListEmptyComponent={!loading ? <EmptyState /> : null}
        refreshing={loading}
        onRefresh={loadLists}
      />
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
  addButton: {
    backgroundColor: Colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontFamily: 'mon-b',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'mon',
    color: Colors.grey,
    textAlign: 'center',
  },
  listItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.grey,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  listContent: {
    flex: 1,
    flexDirection: 'row',
  },
  listImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  placeholderImage: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  listName: {
    fontSize: 18,
    fontFamily: 'mon-sb',
    marginBottom: 4,
  },
  listDate: {
    fontSize: 12,
    fontFamily: 'mon',
    color: Colors.grey,
    marginBottom: 6,
  },
  privacyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  privacyText: {
    fontSize: 12,
    fontFamily: 'mon',
    color: Colors.grey,
  },
  deleteButton: {
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
});

export default WishlistsPage;
