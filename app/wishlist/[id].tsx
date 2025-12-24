import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@clerk/clerk-expo';
import { List, Item } from '@/types/wishlist';
import {
  getListById,
  getItemsByListId,
  deleteItem,
  toggleItemComplete,
  updateList,
} from '@/services/database/wishlistDb';
import Colors from '@/constants/Colors';

const WishlistDetailsScreen = () => {
  const { id } = useLocalSearchParams();
  const { userId } = useAuth();
  const router = useRouter();
  const [list, setList] = useState<List | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const listId = parseInt(id as string);
      const [listData, itemsData] = await Promise.all([
        getListById(listId),
        getItemsByListId(listId),
      ]);
      setList(listData);
      setItems(itemsData);
    } catch (error) {
      console.error('Error loading wishlist:', error);
      Alert.alert('Error', 'Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  // Reload data when screen comes into focus (e.g., after adding an item)
  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [id])
  );

  const handleToggleComplete = async (itemId: number, currentStatus: boolean) => {
    try {
      await toggleItemComplete(itemId, !currentStatus);
      await loadData();
    } catch (error) {
      console.error('Error toggling item:', error);
      Alert.alert('Error', 'Failed to update item');
    }
  };

  const handleDeleteItem = (itemId: number, itemName: string) => {
    Alert.alert('Delete Item', `Are you sure you want to delete "${itemName}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteItem(itemId);
            await loadData();
          } catch (error) {
            console.error('Error deleting item:', error);
            Alert.alert('Error', 'Failed to delete item');
          }
        },
      },
    ]);
  };

  const handleEditList = () => {
    // For now, we'll just show alert - can implement edit modal later
    Alert.alert('Edit List', 'Edit functionality coming soon');
  };

  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.itemCard}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => handleToggleComplete(item.id, item.completed)}
      >
        <Ionicons
          name={item.completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={28}
          color={item.completed ? Colors.primary : Colors.grey}
        />
      </TouchableOpacity>

      <View style={styles.itemContent}>
        {item.image_url && (
          <Image source={{ uri: item.image_url }} style={styles.itemImage} />
        )}

        <View style={styles.itemInfo}>
          <Text style={[styles.itemName, item.completed && styles.itemNameCompleted]}>
            {item.name}
          </Text>

          {item.description && (
            <Text style={styles.itemDescription} numberOfLines={2}>
              {item.description}
            </Text>
          )}

          <View style={styles.itemMeta}>
            {item.cost !== null && item.cost > 0 && (
              <Text style={styles.itemCost}>${item.cost.toFixed(2)}</Text>
            )}
            {item.link_url && (
              <Ionicons name="link-outline" size={14} color={Colors.primary} />
            )}
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteItem(item.id, item.name)}
      >
        <Ionicons name="trash-outline" size={20} color={Colors.grey} />
      </TouchableOpacity>
    </View>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="list-outline" size={80} color={Colors.grey} />
      <Text style={styles.emptyTitle}>No Items Yet</Text>
      <Text style={styles.emptyText}>Start adding items to your wishlist</Text>
    </View>
  );

  if (!list) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;

  return (
    <View style={styles.container}>
      <ScrollView>
        {list.image_url && (
          <Image source={{ uri: list.image_url }} style={styles.headerImage} />
        )}

        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.listName}>{list.name}</Text>
            <View style={styles.statsRow}>
              <View style={styles.privacyBadge}>
                <Ionicons
                  name={list.privacy_type === 1 ? 'globe-outline' : 'lock-closed-outline'}
                  size={14}
                  color={Colors.grey}
                />
                <Text style={styles.privacyText}>
                  {list.privacy_type === 1 ? 'Public' : 'Private'}
                </Text>
              </View>
              {totalCount > 0 && (
                <Text style={styles.progressText}>
                  {completedCount} of {totalCount} completed
                </Text>
              )}
            </View>
          </View>
          <TouchableOpacity style={styles.editButton} onPress={handleEditList}>
            <Ionicons name="ellipsis-horizontal" size={24} color={Colors.grey} />
          </TouchableOpacity>
        </View>

        {totalCount > 0 && (
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${(completedCount / totalCount) * 100}%` },
                ]}
              />
            </View>
          </View>
        )}

        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={items.length === 0 ? styles.emptyContainer : styles.list}
          ListEmptyComponent={<EmptyState />}
          scrollEnabled={false}
        />
      </ScrollView>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          router.push({
            pathname: '/(modals)/add-item',
            params: { listId: id },
          })
        }
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerImage: {
    width: '100%',
    height: 200,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.grey,
  },
  headerContent: {
    flex: 1,
  },
  listName: {
    fontSize: 28,
    fontFamily: 'mon-b',
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  progressText: {
    fontSize: 12,
    fontFamily: 'mon',
    color: Colors.grey,
  },
  editButton: {
    padding: 8,
  },
  progressBarContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  list: {
    padding: 16,
  },
  emptyContainer: {
    paddingVertical: 60,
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
  itemCard: {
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
  checkboxContainer: {
    paddingRight: 12,
    justifyContent: 'flex-start',
    paddingTop: 4,
  },
  itemContent: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  itemInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 16,
    fontFamily: 'mon-sb',
    marginBottom: 4,
  },
  itemNameCompleted: {
    textDecorationLine: 'line-through',
    color: Colors.grey,
  },
  itemDescription: {
    fontSize: 13,
    fontFamily: 'mon',
    color: Colors.grey,
    marginBottom: 6,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  itemCost: {
    fontSize: 14,
    fontFamily: 'mon-sb',
    color: Colors.primary,
  },
  deleteButton: {
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: Colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default WishlistDetailsScreen;
