// Transaction CRUD operations
import { getDatabase } from './db';
import type { Transaction, TransactionWithCategory, CreateTransactionInput, UpdateTransactionInput, CategorySummary } from '@/types';

/**
 * Get all transactions with category info
 */
export async function getAllTransactions(): Promise<TransactionWithCategory[]> {
  const db = await getDatabase();
  
  const result = await db.getAllAsync<TransactionWithCategory>(`
    SELECT 
      t.*,
      c.name as category_name,
      c.icon as category_icon,
      c.color as category_color
    FROM transactions t
    LEFT JOIN categories c ON t.category_id = c.id
    ORDER BY t.date DESC, t.created_at DESC
  `);
  
  return result;
}

/**
 * Get transactions by month
 */
export async function getTransactionsByMonth(
  year: number, 
  month: number
): Promise<TransactionWithCategory[]> {
  const db = await getDatabase();
  
  // Format: YYYY-MM
  const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
  
  const result = await db.getAllAsync<TransactionWithCategory>(`
    SELECT 
      t.*,
      c.name as category_name,
      c.icon as category_icon,
      c.color as category_color
    FROM transactions t
    LEFT JOIN categories c ON t.category_id = c.id
    WHERE strftime('%Y-%m', t.date) = ?
    ORDER BY t.date DESC, t.created_at DESC
  `, [monthStr]);
  
  return result;
}

/**
 * Get recent transactions (limited)
 */
export async function getRecentTransactions(limit: number = 10): Promise<TransactionWithCategory[]> {
  const db = await getDatabase();
  
  const result = await db.getAllAsync<TransactionWithCategory>(`
    SELECT 
      t.*,
      c.name as category_name,
      c.icon as category_icon,
      c.color as category_color
    FROM transactions t
    LEFT JOIN categories c ON t.category_id = c.id
    ORDER BY t.date DESC, t.created_at DESC
    LIMIT ?
  `, [limit]);
  
  return result;
}

/**
 * Get transaction by ID
 */
export async function getTransactionById(id: number): Promise<TransactionWithCategory | null> {
  const db = await getDatabase();
  
  const result = await db.getFirstAsync<TransactionWithCategory>(`
    SELECT 
      t.*,
      c.name as category_name,
      c.icon as category_icon,
      c.color as category_color
    FROM transactions t
    LEFT JOIN categories c ON t.category_id = c.id
    WHERE t.id = ?
  `, [id]);
  
  return result;
}

/**
 * Create new transaction
 */
export async function createTransaction(input: CreateTransactionInput): Promise<number> {
  const db = await getDatabase();
  
  const result = await db.runAsync(`
    INSERT INTO transactions (amount, type, category_id, date, note)
    VALUES (?, ?, ?, ?, ?)
  `, [input.amount, input.type, input.category_id, input.date, input.note || null]);
  
  return result.lastInsertRowId;
}

/**
 * Update transaction
 */
export async function updateTransaction(input: UpdateTransactionInput): Promise<void> {
  const db = await getDatabase();
  
  const fields: string[] = [];
  const values: (string | number | null)[] = [];
  
  if (input.amount !== undefined) {
    fields.push('amount = ?');
    values.push(input.amount);
  }
  if (input.type !== undefined) {
    fields.push('type = ?');
    values.push(input.type);
  }
  if (input.category_id !== undefined) {
    fields.push('category_id = ?');
    values.push(input.category_id);
  }
  if (input.date !== undefined) {
    fields.push('date = ?');
    values.push(input.date);
  }
  if (input.note !== undefined) {
    fields.push('note = ?');
    values.push(input.note || null);
  }
  
  if (fields.length === 0) return;
  
  values.push(input.id);
  
  await db.runAsync(
    `UPDATE transactions SET ${fields.join(', ')} WHERE id = ?`,
    values
  );
}

/**
 * Delete transaction
 */
export async function deleteTransaction(id: number): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM transactions WHERE id = ?', [id]);
}

/**
 * Get monthly summary (income, expense, balance)
 */
export async function getMonthlySummary(year: number, month: number): Promise<{ income: number; expense: number }> {
  const db = await getDatabase();
  
  const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
  
  const result = await db.getFirstAsync<{ income: number; expense: number }>(`
    SELECT
      COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
      COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense
    FROM transactions
    WHERE strftime('%Y-%m', date) = ?
  `, [monthStr]);
  
  return result || { income: 0, expense: 0 };
}

/**
 * Get total balance (all time)
 */
export async function getTotalBalance(): Promise<number> {
  const db = await getDatabase();
  
  const result = await db.getFirstAsync<{ balance: number }>(`
    SELECT
      COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE -amount END), 0) as balance
    FROM transactions
  `);
  
  return result?.balance || 0;
}

/**
 * Get expense summary by category for a month
 */
export async function getExpenseByCategoryForMonth(
  year: number, 
  month: number
): Promise<CategorySummary[]> {
  const db = await getDatabase();
  
  const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
  
  const result = await db.getAllAsync<{
    category_id: number;
    category_name: string;
    category_color: string;
    category_icon: string;
    total: number;
  }>(`
    SELECT
      c.id as category_id,
      c.name as category_name,
      c.color as category_color,
      c.icon as category_icon,
      SUM(t.amount) as total
    FROM transactions t
    JOIN categories c ON t.category_id = c.id
    WHERE t.type = 'expense' AND strftime('%Y-%m', t.date) = ?
    GROUP BY c.id
    ORDER BY total DESC
  `, [monthStr]);
  
  // Calculate percentages
  const totalExpense = result.reduce((sum, item) => sum + item.total, 0);
  
  return result.map(item => ({
    ...item,
    percentage: totalExpense > 0 ? (item.total / totalExpense) * 100 : 0
  }));
}

/**
 * Get all transactions for backup
 */
export async function getAllTransactionsRaw(): Promise<Transaction[]> {
  const db = await getDatabase();
  return db.getAllAsync<Transaction>('SELECT * FROM transactions ORDER BY date DESC');
}

/**
 * Bulk insert transactions (for restore)
 */
export async function bulkInsertTransactions(transactions: Transaction[]): Promise<void> {
  const db = await getDatabase();
  
  const statement = await db.prepareAsync(`
    INSERT INTO transactions (amount, type, category_id, date, note, created_at)
    VALUES ($amount, $type, $category_id, $date, $note, $created_at)
  `);
  
  try {
    for (const tx of transactions) {
      await statement.executeAsync({
        $amount: tx.amount,
        $type: tx.type,
        $category_id: tx.category_id,
        $date: tx.date,
        $note: tx.note,
        $created_at: tx.created_at
      });
    }
  } finally {
    await statement.finalizeAsync();
  }
}
