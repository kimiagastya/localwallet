// Dashboard / Home Screen - Dark Mode Only
import React, { useCallback } from 'react';
import { ScrollView, StyleSheet, RefreshControl, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { BalanceCard } from '@/components/dashboard/BalanceCard';
import { MonthlySummary } from '@/components/dashboard/MonthlySummary';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { FAB } from '@/components/ui/FAB';
import { useTransactions } from '@/contexts';
import { getMonthName } from '@/utils/date';
import type { TransactionWithCategory } from '@/types';

export default function HomeScreen() {
  const router = useRouter();
  
  const {
    recentTransactions,
    totalBalance,
    monthlyIncome,
    monthlyExpense,
    selectedMonth,
    selectedYear,
    isLoading,
    refreshData,
  } = useTransactions();
  
  const handleAddTransaction = useCallback(() => {
    router.push('/add-transaction');
  }, [router]);
  
  const handleTransactionPress = useCallback((transaction: TransactionWithCategory) => {
    router.push(`/transaction/${transaction.id}`);
  }, [router]);
  
  const monthLabel = `${getMonthName(selectedMonth)} ${selectedYear}`;
  
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.greeting}>LocalWallet</ThemedText>
            <ThemedText style={styles.subtitle}>{monthLabel}</ThemedText>
          </View>
        </View>
        
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={refreshData}
              tintColor="#ECEDEE"
            />
          }
        >
          {/* Balance Card */}
          <BalanceCard balance={totalBalance} />
          
          {/* Monthly Summary */}
          <MonthlySummary income={monthlyIncome} expense={monthlyExpense} />
          
          {/* Recent Transactions */}
          <TransactionList
            transactions={recentTransactions}
            onTransactionPress={handleTransactionPress}
            title="Transaksi Terbaru"
            emptyMessage="Belum ada transaksi"
          />
          
          {/* Bottom padding for FAB */}
          <View style={styles.bottomPadding} />
        </ScrollView>
        
        {/* Floating Action Button */}
        <FAB onPress={handleAddTransaction} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECEDEE',
  },
  subtitle: {
    fontSize: 14,
    color: '#9BA1A6',
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  bottomPadding: {
    height: 80,
  },
});
