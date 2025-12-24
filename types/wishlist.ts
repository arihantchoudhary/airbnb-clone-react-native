// Wishlist TypeScript Types

export interface List {
  id: number;
  name: string;
  image_url: string | null;
  created_by: string; // Clerk user ID
  created_on: string; // ISO date string
  privacy_type: number; // FK to PrivacyType
}

export interface PrivacyType {
  id: number;
  type: 'public' | 'private';
}

export interface ListPrivacyUser {
  id: number;
  list_id: number;
  user_id: string; // Clerk user ID
  created_on: string; // ISO date string
}

export interface Item {
  id: number;
  list_id: number;
  name: string;
  description: string | null;
  cost: number | null;
  link_url: string | null;
  image_url: string | null;
  completed: boolean; // Track if item is marked complete
  created_on: string; // ISO date string
}

// Input types for creating/updating
export type CreateListInput = Omit<List, 'id' | 'created_on'>;
export type UpdateListInput = Partial<Omit<List, 'id' | 'created_by' | 'created_on'>>;

export type CreateItemInput = Omit<Item, 'id' | 'created_on'>;
export type UpdateItemInput = Partial<Omit<Item, 'id' | 'list_id' | 'created_on'>>;

export type CreateListPrivacyUserInput = Omit<ListPrivacyUser, 'id' | 'created_on'>;
