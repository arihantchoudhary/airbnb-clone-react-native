# Testing Guide - 5 Pages to Test

## How to Start the App

```bash
# In your terminal, run:
npm start

# Then choose your platform:
# Press 'i' for iOS Simulator (Mac only)
# Press 'a' for Android Emulator
# Or scan QR code with Expo Go app on your phone
```

---

## The 5 Pages to Test

### 1️⃣ **PROFILE PAGE**
**How to access:** Tap the **Profile** tab (bottom right, person icon)

**What to test:**
- ✅ See your profile with name, email, and avatar
- ✅ Tap avatar to change profile picture
- ✅ Tap pencil icon to edit your name
- ✅ See "My Wishlists" section showing count of wishlists
- ✅ Tap "My Wishlists" → should navigate to Wishlists page
- ✅ Scroll to see logout button

**Expected behavior:**
- Profile loads with your Clerk user info
- Avatar updates when you select a new photo
- Name edits save successfully
- Wishlist count updates dynamically

---

### 2️⃣ **GIFT STORE PAGE** (Click to Open Amazon)
**How to access:** Tap the **Gift Store** tab (bottom left, storefront icon)

**What to test:**
- ✅ See a nice UI with store icon and Amazon logo
- ✅ Tap the **Amazon logo** → opens Amazon.com in browser
- ✅ OR tap "Shop on Amazon" button → also opens Amazon
- ✅ Return to app and see the Gift Store page still there

**Expected behavior:**
- Amazon ONLY opens when you click the logo or button
- NOT automatically on page load
- Clean UI with clear instructions

---

### 3️⃣ **WISHLISTS PAGE**
**How to access:** Tap the **Wishlists** tab (second from left, heart icon)

**What to test:**
- ✅ See "My Wishlists" header with + button
- ✅ If empty: See "No Wishlists Yet" message
- ✅ Tap + button → Opens "Create Wishlist" modal
- ✅ **Create a wishlist:**
  - Add a name (e.g., "Birthday 2024")
  - Optionally add a cover image
  - Choose Public or Private
  - Tap "Create Wishlist"
- ✅ See your new wishlist appear in the list
- ✅ Pull down to refresh the list
- ✅ Tap a wishlist → Opens wishlist details page
- ✅ Tap trash icon → Deletes wishlist (with confirmation)

**Expected behavior:**
- Lists display with images, names, privacy badges
- Created date shows
- Delete confirmation appears before deletion
- Pull-to-refresh works

---

### 4️⃣ **WISHLIST DETAILS PAGE** (View & Manage Items)
**How to access:** Tap any wishlist from the Wishlists page

**What to test:**
- ✅ See wishlist name and cover image (if set)
- ✅ See privacy badge (Public/Private)
- ✅ If empty: See "No Items Yet" message
- ✅ Tap floating + button (bottom right) → Opens "Add Item" modal
- ✅ **Add an item:**
  - Enter item name (required)
  - Add description (optional)
  - Add price (optional)
  - Add product link (optional)
  - Add item image (optional)
  - Tap "Add to Wishlist"
- ✅ See item appear in the list
- ✅ **Mark item complete:** Tap circle icon next to item
- ✅ See progress bar update (e.g., "1 of 3 completed")
- ✅ **Delete item:** Tap trash icon → Confirm deletion
- ✅ Tap back to return to wishlists list

**Expected behavior:**
- Items show name, description, price, and image
- Completed items have checkmark and strike-through text
- Progress bar fills based on completed items
- Product links open in browser if you tap them in edit view

---

### 5️⃣ **ADD ITEM MODAL** (Detailed Item Creation)
**How to access:** From Wishlist Details → Tap floating + button

**What to test:**
- ✅ See "Add Item to Wishlist" form
- ✅ Tap image picker → Select photo from camera roll
- ✅ Remove image by tapping X button
- ✅ Enter item details:
  - **Name:** "Wireless Headphones" (required)
  - **Description:** "Black, noise-canceling, Bluetooth"
  - **Price:** 149.99
  - **Link:** https://amazon.com/some-product
- ✅ Tap "Test Link" icon → Opens URL in browser
- ✅ Tap "Add to Wishlist" → Item appears in list
- ✅ Close modal → Returns to wishlist details

**Expected behavior:**
- Image picker requests permission first time
- Price input only accepts numbers
- Link validation works
- All fields save correctly

---

## Bonus Pages (Already in App)

### 📧 **INBOX PAGE** (Coming Soon)
**How to access:** Tap Inbox tab (chat bubble icon)
- Shows placeholder UI with "No Messages Yet"
- Displays upcoming messaging features

### 🎁 **MY GIFTS PAGE** (Coming Soon)
**How to access:** Tap Trips tab (now renamed to "My Gifts")
- Shows placeholder UI with "No Gifts Tracked Yet"
- Displays upcoming gift tracking features

---

## Complete Testing Flow (Recommended Order)

### First Time Setup:
1. **Start app** → Should auto-open login modal
2. **Sign in** with Clerk (email/Google/Apple/Facebook)
3. **Navigate to Profile** → Verify your info loaded

### Core Wishlist Flow:
4. **Go to Wishlists tab** → Should be empty
5. **Create a wishlist:**
   - Name: "Holiday Gifts 2024"
   - Add cover image (optional)
   - Set to Public
   - Save
6. **Tap the wishlist** → Opens details (empty)
7. **Add 3 items:**
   - Item 1: "Gaming Mouse" - $79.99
   - Item 2: "Coffee Maker" - $120
   - Item 3: "Running Shoes" - $95
8. **Mark item 1 complete** → Check progress bar shows 33%
9. **Mark item 2 complete** → Progress bar shows 66%
10. **Delete item 3** → Progress bar shows 100% (2 of 2)

### Secondary Features:
11. **Go to Gift Store tab** → Amazon opens automatically
12. **Go to Profile** → See "1 list" under My Wishlists
13. **Go to Inbox** → See placeholder UI
14. **Go to My Gifts** → See placeholder UI

---

## Known Behaviors

### Images
- Images are stored as local file URIs from your device
- On iOS Simulator: Need to add photos to camera roll first
- On Android: Works with any image in gallery

### Database
- All data is LOCAL to your device (SQLite)
- Won't sync across devices (future enhancement)
- Data persists even after closing app

### Amazon Link
- Opens in default browser (Safari/Chrome)
- App stays running in background
- Can return to app using task switcher

---

## Troubleshooting

### App won't start
```bash
# Clear cache and restart
npm start --clear
```

### Database errors
- Check console for "Database initialized successfully"
- App auto-creates database on first launch

### Images not loading
- Grant camera roll permissions when prompted
- On simulator: Add sample photos first

### Modal won't close
- Tap X button in top left
- Or swipe down (on iOS)

---

## Success Criteria

You've successfully tested everything when:
- ✅ Created at least 1 wishlist
- ✅ Added at least 2 items to a list
- ✅ Marked an item as complete
- ✅ Deleted an item
- ✅ Amazon opened from Gift Store tab
- ✅ Profile shows correct wishlist count
- ✅ All 5 main pages loaded without errors

---

## Quick Reference - 5 Key Pages

| Page | Tab Icon | What to Test |
|------|----------|--------------|
| **1. Profile** | Person icon | Edit profile, view wishlists link |
| **2. Gift Store** | Storefront icon | Auto-open Amazon browser |
| **3. Wishlists** | Heart icon | Create/view/delete wishlists |
| **4. Wishlist Details** | (tap a list) | Add/complete/delete items |
| **5. Add Item Modal** | (+ button) | Create items with all fields |

---

Have fun testing! 🎉
