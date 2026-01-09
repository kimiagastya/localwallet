// Statistics Screen - Dark Mode Only
import React, { useState, useEffect, useCallback } from 'react';
import { ScrollView, StyleSheet, RefreshControl, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { MonthSelector } from '@/components/stats/MonthSelector';
import { ExpensePieChart } from '@/components/stats/ExpensePieChart';
import { MonthlySummary } from '@/components/dashboard/MonthlySummary';
import { useTransactions } from '@/contexts';
import { getExpenseByCategoryForMonth } from '@/database';
import type { CategorySummary } from '@/types';

export default function StatsScreen() {
  const { monthlyIncome, monthlyExpense, selectedMonth, selectedYear, setSelectedMonth } = useTransactions();
  
  const [expenseByCategory, setExpenseByCategory] = useState<CategorySummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const loadCategoryData = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getExpenseByCategoryForMonth(selectedYear, selectedMonth);
      setExpenseByCategory(data);
    } catch (error) {
      console.error('Error loading category data:', error);
    } finally {
      setIsLoading(false);
    }
  }, [selectedYear, selectedMonth]);
  
  useEffect(() => {
    loadCategoryData();
  }, [loadCategoryData]);
  
  const handleMonthChange = useCallback((month: number, year: number) => {
    setSelectedMonth(month, year);
  }, [setSelectedMonth]);
  
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText style={styles.title}>Statistik</ThemedText>
        </View>
        
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={loadCategoryData}
              tintColor="#ECEDEE"
            />
          }
        >
          {/* Month Selector */}
          <MonthSelector
            month={selectedMonth}
            year={selectedYear}
            onChange={handleMonthChange}
          />
          
          {/* Monthly Summary */}
          <MonthlySummary income={monthlyIncome} expense={monthlyExpense} />
          
          {/* Section Title */}
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>Pengeluaran per Kategori</ThemedText>
          </View>
          
          {/* Pie Chart */}
          <ExpensePieChart
            data={expenseByCategory}
            totalExpense={monthlyExpense}
          />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECEDEE',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ECEDEE',
  },
});
