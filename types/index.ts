// TypeScript interfaces untuk LocalWallet

export type TransactionType = 'income' | 'expense';

export interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
  is_default: boolean;
  created_at: string;
}

export interface Transaction {
  id: number;
  amount: number;
  type: TransactionType;
  category_id: number;
  category?: Category;
  date: string;
  note: string | null;
  created_at: string;
}

export interface TransactionWithCategory extends Transaction {
  category_name: string;
  category_icon: string;
  category_color: string;
}

export interface MonthlySummary {
  income: number;
  expense: number;
  balance: number;
}

export interface CategorySummary {
  category_id: number;
  category_name: string;
  category_color: string;
  category_icon: string;
  total: number;
  percentage: number;
}

export interface BackupData {
  version: string;
  exported_at: string;
  categories: Category[];
  transactions: Transaction[];
}

export interface CreateTransactionInput {
  amount: number;
  type: TransactionType;
  category_id: number;
  date: string;
  note?: string;
}

export interface UpdateTransactionInput extends Partial<CreateTransactionInput> {
  id: number;
}

export interface CreateCategoryInput {
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
}

export interface UpdateCategoryInput extends Partial<CreateCategoryInput> {
  id: number;
}
