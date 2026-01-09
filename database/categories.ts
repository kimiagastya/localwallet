// Category CRUD operations
import { getDatabase } from './db';
import type { Category, CreateCategoryInput, UpdateCategoryInput, TransactionType } from '@/types';

/**
 * Get all categories
 */
export async function getAllCategories(): Promise<Category[]> {
  const db = await getDatabase();
  
  const result = await db.getAllAsync<Category>(`
    SELECT * FROM categories ORDER BY is_default DESC, name ASC
  `);
  
  return result.map(cat => ({
    ...cat,
    is_default: Boolean(cat.is_default)
  }));
}

/**
 * Get categories by type
 */
export async function getCategoriesByType(type: TransactionType): Promise<Category[]> {
  const db = await getDatabase();
  
  const result = await db.getAllAsync<Category>(`
    SELECT * FROM categories WHERE type = ? ORDER BY is_default DESC, name ASC
  `, [type]);
  
  return result.map(cat => ({
    ...cat,
    is_default: Boolean(cat.is_default)
  }));
}

/**
 * Get category by ID
 */
export async function getCategoryById(id: number): Promise<Category | null> {
  const db = await getDatabase();
  
  const result = await db.getFirstAsync<Category>(`
    SELECT * FROM categories WHERE id = ?
  `, [id]);
  
  if (result) {
    return {
      ...result,
      is_default: Boolean(result.is_default)
    };
  }
  
  return null;
}

/**
 * Create new category
 */
export async function createCategory(input: CreateCategoryInput): Promise<number> {
  const db = await getDatabase();
  
  const result = await db.runAsync(`
    INSERT INTO categories (name, icon, color, type, is_default)
    VALUES (?, ?, ?, ?, 0)
  `, [input.name, input.icon, input.color, input.type]);
  
  return result.lastInsertRowId;
}

/**
 * Update category
 */
export async function updateCategory(input: UpdateCategoryInput): Promise<void> {
  const db = await getDatabase();
  
  const fields: string[] = [];
  const values: (string | number)[] = [];
  
  if (input.name !== undefined) {
    fields.push('name = ?');
    values.push(input.name);
  }
  if (input.icon !== undefined) {
    fields.push('icon = ?');
    values.push(input.icon);
  }
  if (input.color !== undefined) {
    fields.push('color = ?');
    values.push(input.color);
  }
  if (input.type !== undefined) {
    fields.push('type = ?');
    values.push(input.type);
  }
  
  if (fields.length === 0) return;
  
  values.push(input.id);
  
  await db.runAsync(
    `UPDATE categories SET ${fields.join(', ')} WHERE id = ?`,
    values
  );
}

/**
 * Delete category (only if not default and no transactions)
 */
export async function deleteCategory(id: number): Promise<{ success: boolean; error?: string }> {
  const db = await getDatabase();
  
  // Check if default
  const category = await getCategoryById(id);
  if (!category) {
    return { success: false, error: 'Kategori tidak ditemukan' };
  }
  
  if (category.is_default) {
    return { success: false, error: 'Kategori default tidak bisa dihapus' };
  }
  
  // Check if has transactions
  const txCount = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM transactions WHERE category_id = ?',
    [id]
  );
  
  if (txCount && txCount.count > 0) {
    return { success: false, error: `Kategori ini memiliki ${txCount.count} transaksi. Hapus transaksi terlebih dahulu.` };
  }
  
  await db.runAsync('DELETE FROM categories WHERE id = ?', [id]);
  return { success: true };
}

/**
 * Get all categories for backup
 */
export async function getAllCategoriesRaw(): Promise<Category[]> {
  const db = await getDatabase();
  const result = await db.getAllAsync<Category>('SELECT * FROM categories');
  return result.map(cat => ({
    ...cat,
    is_default: Boolean(cat.is_default)
  }));
}

/**
 * Bulk insert categories (for restore)
 */
export async function bulkInsertCategories(categories: Category[]): Promise<void> {
  const db = await getDatabase();
  
  const statement = await db.prepareAsync(`
    INSERT INTO categories (name, icon, color, type, is_default, created_at)
    VALUES ($name, $icon, $color, $type, $is_default, $created_at)
  `);
  
  try {
    for (const cat of categories) {
      await statement.executeAsync({
        $name: cat.name,
        $icon: cat.icon,
        $color: cat.color,
        $type: cat.type,
        $is_default: cat.is_default ? 1 : 0,
        $created_at: cat.created_at
      });
    }
  } finally {
    await statement.finalizeAsync();
  }
}

/**
 * Clear all categories (for reset/restore)
 */
export async function clearAllCategories(): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM categories');
}
