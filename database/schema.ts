// SQL Schema definitions untuk LocalWallet

export const CREATE_CATEGORIES_TABLE = `
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    icon TEXT NOT NULL,
    color TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
    is_default INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`;

export const CREATE_TRANSACTIONS_TABLE = `
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
    category_id INTEGER NOT NULL,
    date TEXT NOT NULL,
    note TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
  );
`;

export const CREATE_INDEXES = `
  CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
  CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
  CREATE INDEX IF NOT EXISTS idx_transactions_category ON transactions(category_id);
  CREATE INDEX IF NOT EXISTS idx_categories_type ON categories(type);
`;

// Default categories seed data
export const DEFAULT_CATEGORIES = [
  // Expense categories
  { name: 'Makanan', icon: 'restaurant', color: '#FF6B6B', type: 'expense' as const },
  { name: 'Transportasi', icon: 'car', color: '#4ECDC4', type: 'expense' as const },
  { name: 'Tagihan', icon: 'receipt', color: '#45B7D1', type: 'expense' as const },
  { name: 'Belanja', icon: 'bag', color: '#96CEB4', type: 'expense' as const },
  { name: 'Hiburan', icon: 'film', color: '#DDA0DD', type: 'expense' as const },
  { name: 'Kesehatan', icon: 'medical', color: '#FF69B4', type: 'expense' as const },
  { name: 'Pendidikan', icon: 'school', color: '#87CEEB', type: 'expense' as const },
  { name: 'Lainnya', icon: 'ellipsis-horizontal', color: '#A9A9A9', type: 'expense' as const },
  // Income categories
  { name: 'Gaji', icon: 'wallet', color: '#2ECC71', type: 'income' as const },
  { name: 'Hadiah', icon: 'gift', color: '#F39C12', type: 'income' as const },
  { name: 'Freelance', icon: 'laptop', color: '#3498DB', type: 'income' as const },
  { name: 'Investasi', icon: 'trending-up', color: '#9B59B6', type: 'income' as const },
  { name: 'Bonus', icon: 'star', color: '#E74C3C', type: 'income' as const },
  { name: 'Lainnya', icon: 'ellipsis-horizontal', color: '#95A5A6', type: 'income' as const },
];

export const SEED_CATEGORIES = DEFAULT_CATEGORIES.map(cat => `
  INSERT OR IGNORE INTO categories (name, icon, color, type, is_default)
  VALUES ('${cat.name}', '${cat.icon}', '${cat.color}', '${cat.type}', 1);
`).join('\n');
