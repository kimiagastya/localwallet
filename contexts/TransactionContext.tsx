// Transaction Context untuk state management
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  getRecentTransactions,
  getTransactionsByMonth,
  getMonthlySummary,
  getTotalBalance,
  createTransaction as dbCreateTransaction,
  updateTransaction as dbUpdateTransaction,
  deleteTransaction as dbDeleteTransaction,
} from '@/database';
import type { TransactionWithCategory, CreateTransactionInput, UpdateTransactionInput } from '@/types';
import { getCurrentMonthYear } from '@/utils/date';

interface TransactionContextType {
  // State
  recentTransactions: TransactionWithCategory[];
  monthlyTransactions: TransactionWithCategory[];
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  selectedMonth: number;
  selectedYear: number;
  isLoading: boolean;
  
  // Actions
  refreshData: () => Promise<void>;
  addTransaction: (input: CreateTransactionInput) => Promise<number>;
  updateTransaction: (input: UpdateTransactionInput) => Promise<void>;
  deleteTransaction: (id: number) => Promise<void>;
  setSelectedMonth: (month: number, year: number) => void;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

interface TransactionProviderProps {
  children: ReactNode;
}

export function TransactionProvider({ children }: TransactionProviderProps) {
  const { month: currentMonth, year: currentYear } = getCurrentMonthYear();
  
  const [recentTransactions, setRecentTransactions] = useState<TransactionWithCategory[]>([]);
  const [monthlyTransactions, setMonthlyTransactions] = useState<TransactionWithCategory[]>([]);
  const [totalBalance, setTotalBalance] = useState(0);
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [monthlyExpense, setMonthlyExpense] = useState(0);
  const [selectedMonth, setSelectedMonthState] = useState(currentMonth);
  const [selectedYear, setSelectedYearState] = useState(currentYear);
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Fetch all data in parallel
      const [recent, monthly, balance, summary] = await Promise.all([
        getRecentTransactions(10),
        getTransactionsByMonth(selectedYear, selectedMonth),
        getTotalBalance(),
        getMonthlySummary(selectedYear, selectedMonth),
      ]);
      
      setRecentTransactions(recent);
      setMonthlyTransactions(monthly);
      setTotalBalance(balance);
      setMonthlyIncome(summary.income);
      setMonthlyExpense(summary.expense);
    } catch (error) {
      console.error('Error refreshing transaction data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [selectedMonth, selectedYear]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const addTransaction = useCallback(async (input: CreateTransactionInput): Promise<number> => {
    const id = await dbCreateTransaction(input);
    await refreshData();
    return id;
  }, [refreshData]);

  const updateTransaction = useCallback(async (input: UpdateTransactionInput): Promise<void> => {
    await dbUpdateTransaction(input);
    await refreshData();
  }, [refreshData]);

  const deleteTransaction = useCallback(async (id: number): Promise<void> => {
    await dbDeleteTransaction(id);
    await refreshData();
  }, [refreshData]);

  const setSelectedMonth = useCallback((month: number, year: number) => {
    setSelectedMonthState(month);
    setSelectedYearState(year);
  }, []);

  const value: TransactionContextType = {
    recentTransactions,
    monthlyTransactions,
    totalBalance,
    monthlyIncome,
    monthlyExpense,
    selectedMonth,
    selectedYear,
    isLoading,
    refreshData,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    setSelectedMonth,
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
}
