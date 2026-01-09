// Transaction List Component - Dark Mode Only
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { TransactionItem } from './TransactionItem';
import type { TransactionWithCategory } from '@/types';

interface TransactionListProps {
  transactions: TransactionWithCategory[];
  onTransactionPress?: (transaction: TransactionWithCategory) => void;
  title?: string;
  emptyMessage?: string;
}

export function TransactionList({
  transactions,
  onTransactionPress,
  title = 'Transaksi Terbaru',
  emptyMessage = 'Belum ada transaksi',
}: TransactionListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>{title}</ThemedText>
        <ThemedText style={styles.count}>
          {transactions.length} transaksi
        </ThemedText>
      </View>
      
      {transactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <ThemedText style={styles.emptyText}>{emptyMessage}</ThemedText>
          <ThemedText style={styles.emptyHint}>
            Tap tombol + untuk menambah transaksi
          </ThemedText>
        </View>
      ) : (
        <View style={styles.list}>
          {transactions.map(transaction => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onPress={() => onTransactionPress?.(transaction)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ECEDEE',
  },
  count: {
    fontSize: 13,
    color: '#6B7280',
  },
  list: {
    gap: 0,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
  },
  emptyHint: {
    fontSize: 13,
    color: '#4B5563',
    marginTop: 8,
  },
});
