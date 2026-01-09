// Category Context untuk state management
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  getAllCategories,
  getCategoriesByType,
  createCategory as dbCreateCategory,
  updateCategory as dbUpdateCategory,
  deleteCategory as dbDeleteCategory,
} from '@/database';
import type { Category, CreateCategoryInput, UpdateCategoryInput, TransactionType } from '@/types';

interface CategoryContextType {
  // State
  categories: Category[];
  incomeCategories: Category[];
  expenseCategories: Category[];
  isLoading: boolean;
  
  // Actions
  refreshCategories: () => Promise<void>;
  addCategory: (input: CreateCategoryInput) => Promise<number>;
  updateCategory: (input: UpdateCategoryInput) => Promise<void>;
  deleteCategory: (id: number) => Promise<{ success: boolean; error?: string }>;
  getCategoriesForType: (type: TransactionType) => Category[];
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined);

interface CategoryProviderProps {
  children: ReactNode;
}

export function CategoryProvider({ children }: CategoryProviderProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const incomeCategories = categories.filter(c => c.type === 'income');
  const expenseCategories = categories.filter(c => c.type === 'expense');

  const refreshCategories = useCallback(async () => {
    setIsLoading(true);
    try {
      const cats = await getAllCategories();
      setCategories(cats);
    } catch (error) {
      console.error('Error refreshing categories:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCategories();
  }, [refreshCategories]);

  const addCategory = useCallback(async (input: CreateCategoryInput): Promise<number> => {
    const id = await dbCreateCategory(input);
    await refreshCategories();
    return id;
  }, [refreshCategories]);

  const updateCategory = useCallback(async (input: UpdateCategoryInput): Promise<void> => {
    await dbUpdateCategory(input);
    await refreshCategories();
  }, [refreshCategories]);

  const deleteCategory = useCallback(async (id: number): Promise<{ success: boolean; error?: string }> => {
    const result = await dbDeleteCategory(id);
    if (result.success) {
      await refreshCategories();
    }
    return result;
  }, [refreshCategories]);

  const getCategoriesForType = useCallback((type: TransactionType): Category[] => {
    return categories.filter(c => c.type === type);
  }, [categories]);

  const value: CategoryContextType = {
    categories,
    incomeCategories,
    expenseCategories,
    isLoading,
    refreshCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    getCategoriesForType,
  };

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
}

export function useCategories() {
  const context = useContext(CategoryContext);
  if (context === undefined) {
    throw new Error('useCategories must be used within a CategoryProvider');
  }
  return context;
}
