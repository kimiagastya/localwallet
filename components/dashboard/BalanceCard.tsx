// Balance Card Component - Dark Mode Only
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { formatRupiah } from '@/utils/currency';

interface BalanceCardProps {
  balance: number;
}

export function BalanceCard({ balance }: BalanceCardProps) {
  const isPositive = balance >= 0;
  
  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>Total Saldo</ThemedText>
      <View style={styles.balanceContainer}>
        <ThemedText
          style={[
            styles.balance,
            { color: isPositive ? '#4ADE80' : '#F87171' },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {formatRupiah(balance)}
        </ThemedText>
      </View>
      <View style={styles.indicator}>
        <View style={[styles.dot, { backgroundColor: isPositive ? '#4ADE80' : '#F87171' }]} />
        <ThemedText style={styles.indicatorText}>
          {isPositive ? 'Sehat' : 'Defisit'}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    color: '#9BA1A6',
    marginBottom: 8,
    lineHeight: 20,
  },
  balanceContainer: {
    minHeight: 48,
    justifyContent: 'center',
  },
  balance: {
    fontSize: 34,
    fontWeight: 'bold',
    letterSpacing: -0.5,
    lineHeight: 44,
    includeFontPadding: false,
  },
  indicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  indicatorText: {
    fontSize: 13,
    color: '#9BA1A6',
    lineHeight: 18,
  },
});
