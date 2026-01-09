// Monthly Summary Component - Dark Mode Only
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { formatRupiah } from '@/utils/currency';
import { Ionicons } from '@expo/vector-icons';

interface MonthlySummaryProps {
  income: number;
  expense: number;
}

export function MonthlySummary({ income, expense }: MonthlySummaryProps) {
  return (
    <View style={styles.container}>
      {/* Income Card */}
      <View style={[styles.card, styles.incomeCard]}>
        <View style={styles.iconContainer}>
          <Ionicons name="arrow-down-circle" size={24} color="#4ADE80" />
        </View>
        <View style={styles.textContainer}>
          <ThemedText style={styles.label}>Pemasukan</ThemedText>
          <ThemedText style={[styles.amount, { color: '#4ADE80' }]}>
            {formatRupiah(income)}
          </ThemedText>
        </View>
      </View>
      
      {/* Expense Card */}
      <View style={[styles.card, styles.expenseCard]}>
        <View style={styles.iconContainer}>
          <Ionicons name="arrow-up-circle" size={24} color="#F87171" />
        </View>
        <View style={styles.textContainer}>
          <ThemedText style={styles.label}>Pengeluaran</ThemedText>
          <ThemedText style={[styles.amount, { color: '#F87171' }]}>
            {formatRupiah(expense)}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginTop: 16,
    gap: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  incomeCard: {
    borderLeftWidth: 3,
    borderLeftColor: '#4ADE80',
  },
  expenseCard: {
    borderLeftWidth: 3,
    borderLeftColor: '#F87171',
  },
  iconContainer: {
    marginBottom: 8,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#9BA1A6',
    marginBottom: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
  },
});
