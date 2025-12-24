import * as SQLite from 'expo-sqlite';
import {
  List,
  PrivacyType,
  ListPrivacyUser,
  Item,
  CreateListInput,
  UpdateListInput,
  CreateItemInput,
  UpdateItemInput,
  CreateListPrivacyUserInput,
} from '../../types/wishlist';

const DB_NAME = 'wishlist.db';

// Open database connection
const db = SQLite.openDatabase(DB_NAME);

// Initialize database schema
export const initDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        // Create PrivacyType table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS privacy_type (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type TEXT NOT NULL UNIQUE
          );`
        );

        // Insert default privacy types if not exists
        tx.executeSql(
          `INSERT OR IGNORE INTO privacy_type (id, type) VALUES (1, 'public'), (2, 'private');`
        );

        // Create Lists table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS lists (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            image_url TEXT,
            created_by TEXT NOT NULL,
            created_on TEXT NOT NULL,
            privacy_type INTEGER NOT NULL DEFAULT 1,
            FOREIGN KEY (privacy_type) REFERENCES privacy_type(id)
          );`
        );

        // Create ListPrivacyUser table (for shared access)
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS list_privacy_user (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            list_id INTEGER NOT NULL,
            user_id TEXT NOT NULL,
            created_on TEXT NOT NULL,
            FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE,
            UNIQUE(list_id, user_id)
          );`
        );

        // Create Items table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            list_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            description TEXT,
            cost REAL,
            link_url TEXT,
            image_url TEXT,
            completed INTEGER NOT NULL DEFAULT 0,
            created_on TEXT NOT NULL,
            FOREIGN KEY (list_id) REFERENCES lists(id) ON DELETE CASCADE
          );`
        );
      },
      (error) => reject(error),
      () => resolve()
    );
  });
};

// LISTS CRUD Operations

export const createList = (list: CreateListInput): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `INSERT INTO lists (name, image_url, created_by, created_on, privacy_type) VALUES (?, ?, ?, ?, ?);`,
        [list.name, list.image_url || null, list.created_by, new Date().toISOString(), list.privacy_type],
        (_, result) => resolve(result.insertId || 0),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const getAllLists = (userId: string): Promise<List[]> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT * FROM lists WHERE created_by = ? ORDER BY created_on DESC;`,
        [userId],
        (_, result) => {
          const lists: List[] = [];
          for (let i = 0; i < result.rows.length; i++) {
            lists.push(result.rows.item(i));
          }
          resolve(lists);
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const getListById = (listId: number): Promise<List | null> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT * FROM lists WHERE id = ?;`,
        [listId],
        (_, result) => {
          if (result.rows.length > 0) {
            resolve(result.rows.item(0));
          } else {
            resolve(null);
          }
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const updateList = (listId: number, updates: UpdateListInput): Promise<void> => {
  return new Promise((resolve, reject) => {
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.image_url !== undefined) {
      fields.push('image_url = ?');
      values.push(updates.image_url);
    }
    if (updates.privacy_type !== undefined) {
      fields.push('privacy_type = ?');
      values.push(updates.privacy_type);
    }

    if (fields.length === 0) {
      resolve();
      return;
    }

    values.push(listId);

    db.transaction((tx) => {
      tx.executeSql(
        `UPDATE lists SET ${fields.join(', ')} WHERE id = ?;`,
        values,
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const deleteList = (listId: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `DELETE FROM lists WHERE id = ?;`,
        [listId],
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

// ITEMS CRUD Operations

export const createItem = (item: CreateItemInput): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `INSERT INTO items (list_id, name, description, cost, link_url, image_url, completed, created_on)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
        [
          item.list_id,
          item.name,
          item.description || null,
          item.cost || null,
          item.link_url || null,
          item.image_url || null,
          item.completed ? 1 : 0,
          new Date().toISOString(),
        ],
        (_, result) => resolve(result.insertId || 0),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const getItemsByListId = (listId: number): Promise<Item[]> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT * FROM items WHERE list_id = ? ORDER BY created_on DESC;`,
        [listId],
        (_, result) => {
          const items: Item[] = [];
          for (let i = 0; i < result.rows.length; i++) {
            const item = result.rows.item(i);
            items.push({
              ...item,
              completed: item.completed === 1,
            });
          }
          resolve(items);
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const updateItem = (itemId: number, updates: UpdateItemInput): Promise<void> => {
  return new Promise((resolve, reject) => {
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.description !== undefined) {
      fields.push('description = ?');
      values.push(updates.description);
    }
    if (updates.cost !== undefined) {
      fields.push('cost = ?');
      values.push(updates.cost);
    }
    if (updates.link_url !== undefined) {
      fields.push('link_url = ?');
      values.push(updates.link_url);
    }
    if (updates.image_url !== undefined) {
      fields.push('image_url = ?');
      values.push(updates.image_url);
    }
    if (updates.completed !== undefined) {
      fields.push('completed = ?');
      values.push(updates.completed ? 1 : 0);
    }

    if (fields.length === 0) {
      resolve();
      return;
    }

    values.push(itemId);

    db.transaction((tx) => {
      tx.executeSql(
        `UPDATE items SET ${fields.join(', ')} WHERE id = ?;`,
        values,
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const deleteItem = (itemId: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `DELETE FROM items WHERE id = ?;`,
        [itemId],
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const toggleItemComplete = (itemId: number, completed: boolean): Promise<void> => {
  return updateItem(itemId, { completed });
};

// PRIVACY / SHARING Operations

export const addUserToList = (input: CreateListPrivacyUserInput): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `INSERT INTO list_privacy_user (list_id, user_id, created_on) VALUES (?, ?, ?);`,
        [input.list_id, input.user_id, new Date().toISOString()],
        (_, result) => resolve(result.insertId || 0),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const removeUserFromList = (listId: number, userId: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `DELETE FROM list_privacy_user WHERE list_id = ? AND user_id = ?;`,
        [listId, userId],
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

export const getListSharedUsers = (listId: number): Promise<ListPrivacyUser[]> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT * FROM list_privacy_user WHERE list_id = ?;`,
        [listId],
        (_, result) => {
          const users: ListPrivacyUser[] = [];
          for (let i = 0; i < result.rows.length; i++) {
            users.push(result.rows.item(i));
          }
          resolve(users);
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

// Get all privacy types
export const getPrivacyTypes = (): Promise<PrivacyType[]> => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        `SELECT * FROM privacy_type;`,
        [],
        (_, result) => {
          const types: PrivacyType[] = [];
          for (let i = 0; i < result.rows.length; i++) {
            types.push(result.rows.item(i));
          }
          resolve(types);
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
};

// Utility: Drop all tables (for development/testing)
export const dropAllTables = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql('DROP TABLE IF EXISTS items;');
        tx.executeSql('DROP TABLE IF EXISTS list_privacy_user;');
        tx.executeSql('DROP TABLE IF EXISTS lists;');
        tx.executeSql('DROP TABLE IF EXISTS privacy_type;');
      },
      (error) => reject(error),
      () => resolve()
    );
  });
};
