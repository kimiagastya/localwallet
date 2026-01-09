// Database initialization untuk LocalWallet
import * as SQLite from 'expo-sqlite';
import { CREATE_CATEGORIES_TABLE, CREATE_TRANSACTIONS_TABLE, DEFAULT_CATEGORIES } from './schema';

const DATABASE_NAME = 'localwallet.db';

let db: SQLite.SQLiteDatabase | null = null;

/**
 * Get or create database instance
 */
export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;
  
  db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  return db;
}

/**
 * Initialize database with tables and seed data
 */
export async function initializeDatabase(): Promise<void> {
  const database = await getDatabase();
  
  // Enable foreign keys
  await database.execAsync('PRAGMA foreign_keys = ON;');
  
  // Create tables
  await database.execAsync(CREATE_CATEGORIES_TABLE);
  await database.execAsync(CREATE_TRANSACTIONS_TABLE);
  
  // Create indexes
  await database.execAsync(`
    CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
    CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
    CREATE INDEX IF NOT EXISTS idx_transactions_category ON transactions(category_id);
    CREATE INDEX IF NOT EXISTS idx_categories_type ON categories(type);
  `);
  
  // Check if categories need seeding
  const result = await database.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM categories WHERE is_default = 1'
  );
  
  if (!result || result.count === 0) {
    await seedDefaultCategories(database);
  }
}

/**
 * Seed default categories
 */
async function seedDefaultCategories(database: SQLite.SQLiteDatabase): Promise<void> {
  const statement = await database.prepareAsync(
    'INSERT INTO categories (name, icon, color, type, is_default) VALUES ($name, $icon, $color, $type, 1)'
  );
  
  try {
    for (const category of DEFAULT_CATEGORIES) {
      await statement.executeAsync({
        $name: category.name,
        $icon: category.icon,
        $color: category.color,
        $type: category.type
      });
    }
  } finally {
    await statement.finalizeAsync();
  }
}

/**
 * Reset database - drop all data and recreate
 */
export async function resetDatabase(): Promise<void> {
  const database = await getDatabase();
  
  await database.execAsync('DROP TABLE IF EXISTS transactions;');
  await database.execAsync('DROP TABLE IF EXISTS categories;');
  
  // Recreate tables
  await database.execAsync(CREATE_CATEGORIES_TABLE);
  await database.execAsync(CREATE_TRANSACTIONS_TABLE);
  
  // Re-seed default categories
  await seedDefaultCategories(database);
}

/**
 * Close database connection
 */
export async function closeDatabase(): Promise<void> {
  if (db) {
    await db.closeAsync();
    db = null;
  }
}
