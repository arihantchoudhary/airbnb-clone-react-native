# Wishlist Feature Documentation

## Overview

This wishlist feature allows users to create and manage multiple gift wishlists with full CRUD operations on both lists and items. The system uses local SQLite storage via `expo-sqlite`.

## Features Implemented

### 1. User Wishlists
- ✅ Create multiple wishlist lists
- ✅ View all wishlists on the Wishlists tab
- ✅ Delete wishlists (cascades to delete all items)
- ✅ Privacy settings (Public/Private)
- ✅ Optional cover images for lists

### 2. Wishlist Items
- ✅ Add items to wishlists
- ✅ Mark items as complete/incomplete
- ✅ Update item details
- ✅ Delete items
- ✅ Item properties: name, description, cost, product link, image

### 3. User Interface
- ✅ Profile page shows link to wishlists with count
- ✅ Wishlists tab displays all user lists
- ✅ Wishlist details screen shows items with progress tracking
- ✅ Add List modal for creating new wishlists
- ✅ Add Item modal for adding items to lists
- ✅ Pull-to-refresh on list views

## Database Schema

### Tables

#### `privacy_type`
- `id` (INTEGER PRIMARY KEY)
- `type` (TEXT) - "public" or "private"

#### `lists`
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT) - Wishlist name
- `image_url` (TEXT) - Cover image URL (optional)
- `created_by` (TEXT) - Clerk user ID
- `created_on` (TEXT) - ISO date string
- `privacy_type` (INTEGER) - Foreign key to privacy_type

#### `list_privacy_user` (for future sharing functionality)
- `id` (INTEGER PRIMARY KEY)
- `list_id` (INTEGER) - Foreign key to lists
- `user_id` (TEXT) - Clerk user ID
- `created_on` (TEXT) - ISO date string

#### `items`
- `id` (INTEGER PRIMARY KEY)
- `list_id` (INTEGER) - Foreign key to lists
- `name` (TEXT) - Item name
- `description` (TEXT) - Item description (optional)
- `cost` (REAL) - Item price (optional)
- `link_url` (TEXT) - Product URL (optional)
- `image_url` (TEXT) - Item image URL (optional)
- `completed` (INTEGER) - Boolean (0 or 1)
- `created_on` (TEXT) - ISO date string

## File Structure

```
app/
├── _layout.tsx                           # Updated with database init & modal routes
├── (tabs)/
│   ├── profile.tsx                       # Updated with wishlists link
│   └── whishlists.tsx                    # Main wishlists page (list view)
├── (modals)/
│   ├── add-list.tsx                      # Create new wishlist modal
│   └── add-item.tsx                      # Add item to wishlist modal
└── wishlist/
    └── [id].tsx                          # Wishlist details with items

services/
└── database/
    └── wishlistDb.ts                     # SQLite database service layer

types/
└── wishlist.ts                           # TypeScript types/interfaces
```

## How to Run

### Prerequisites
- Node.js and npm installed
- Expo CLI installed
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Installation & Running

1. **Install dependencies** (already done):
   ```bash
   npm install
   ```

2. **Start the Expo development server**:
   ```bash
   npm start
   # or
   npx expo start
   ```

3. **Run on your preferred platform**:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on physical device

### Testing the Wishlist Feature

1. **Sign in** - Use the login modal to authenticate with Clerk
2. **Navigate to Profile** - See the "My Wishlists" section
3. **Go to Wishlists Tab** - View all your wishlists
4. **Create a Wishlist**:
   - Tap the "+" button
   - Add a name, optional image, and set privacy
   - Tap "Create Wishlist"
5. **Add Items**:
   - Tap on a wishlist
   - Tap the floating "+" button
   - Fill in item details (name, description, price, link, image)
   - Tap "Add to Wishlist"
6. **Mark Items Complete**:
   - Tap the circle icon next to any item
   - Watch the progress bar update
7. **Delete Items/Lists**:
   - Tap trash icon on items or lists
   - Confirm deletion

## Database Service API

All database operations are in `services/database/wishlistDb.ts`:

### List Operations
- `initDatabase()` - Initialize database schema
- `createList(list)` - Create new wishlist
- `getAllLists(userId)` - Get all lists for a user
- `getListById(listId)` - Get specific list
- `updateList(listId, updates)` - Update list properties
- `deleteList(listId)` - Delete list and all items

### Item Operations
- `createItem(item)` - Add item to wishlist
- `getItemsByListId(listId)` - Get all items in a list
- `updateItem(itemId, updates)` - Update item properties
- `deleteItem(itemId)` - Delete item
- `toggleItemComplete(itemId, completed)` - Mark item complete/incomplete

### Privacy/Sharing Operations (prepared for future use)
- `addUserToList(input)` - Share list with another user
- `removeUserFromList(listId, userId)` - Revoke sharing access
- `getListSharedUsers(listId)` - Get users who can access list
- `getPrivacyTypes()` - Get available privacy types

## Future Enhancements

### Immediate Improvements
- [ ] Edit existing wishlists (currently shows alert)
- [ ] Edit existing items
- [ ] Search/filter wishlists
- [ ] Sort items (by name, price, date added)
- [ ] Categories/tags for items

### Backend Integration
When ready to move from local SQLite to a backend:
1. Choose backend (Supabase, Firebase, or custom API)
2. Replace database service layer calls
3. Add real-time sync
4. Enable cross-device access
5. Implement sharing with specific users
6. Add notifications when shared list items are updated

### Advanced Features
- [ ] Collaborative wishlists (multiple people can edit)
- [ ] Item claiming (mark who's buying what)
- [ ] Price tracking (notify when items go on sale)
- [ ] Import items from URLs (web scraping)
- [ ] Export wishlists (PDF, CSV)
- [ ] Wishlist templates
- [ ] Gift suggestions based on recipient interests

## Notes

- **Local Storage**: All data is stored locally on the device using SQLite
- **Privacy**: Currently, privacy settings are stored but sharing is not fully implemented (infrastructure is ready)
- **Images**: Image URLs are stored as local file paths from the device's camera roll
- **Clerk Auth**: User authentication is handled by Clerk - all wishlists are tied to Clerk user IDs

## Troubleshooting

### Database Issues
- If you encounter database errors, the app initializes the database on startup
- Check console logs for "Database initialized successfully"
- To reset the database during development, you can call `dropAllTables()` then `initDatabase()`

### Image Picker
- Ensure permissions are granted for camera roll access
- On iOS simulator, you may need to add sample photos first

### Navigation
- If modals don't open, ensure routes are registered in `app/_layout.tsx`
- Check that Stack.Screen names match file paths

## Branch Information

This feature was developed on the `feature/wishlist-system` branch.

To merge to main:
```bash
git checkout main
git merge feature/wishlist-system
```
