// Transaction Item Component - Dark Mode Only
import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { CategoryIcon } from '@/components/ui/CategoryIcon';
import { formatRupiah } from '@/utils/currency';
import { getRelativeDateText } from '@/utils/date';
import type { TransactionWithCategory } from '@/types';

interface TransactionItemProps {
  transaction: TransactionWithCategory;
  onPress?: () => void;
}

export function TransactionItem({ transaction, onPress }: TransactionItemProps) {
  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? '#4ADE80' : '#F87171';
  const amountPrefix = isIncome ? '+' : '-';
  
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <CategoryIcon
        icon={transaction.category_icon}
        color={transaction.category_color}
        size="medium"
      />
      
      <View style={styles.details}>
        <ThemedText style={styles.categoryName} numberOfLines={1}>
          {transaction.category_name}
        </ThemedText>
        {transaction.note ? (
          <ThemedText style={styles.note} numberOfLines={1}>
            {transaction.note}
          </ThemedText>
        ) : (
          <ThemedText style={styles.date}>
            {getRelativeDateText(transaction.date)}
          </ThemedText>
        )}
      </View>
      
      <View style={styles.amountContainer}>
        <ThemedText style={[styles.amount, { color: amountColor }]}>
          {amountPrefix}{formatRupiah(transaction.amount, false)}
        </ThemedText>
        {transaction.note && (
          <ThemedText style={styles.dateSmall}>
            {getRelativeDateText(transaction.date)}
          </ThemedText>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  details: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ECEDEE',
  },
  note: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  date: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
  },
  dateSmall: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
});
