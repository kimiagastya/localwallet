// Expense Chart Component - Custom Progress Bars (no external chart library)
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { formatRupiah } from '@/utils/currency';
import { CategoryIcon } from '@/components/ui/CategoryIcon';
import type { CategorySummary } from '@/types';

interface ExpensePieChartProps {
  data: CategorySummary[];
  totalExpense: number;
}

const { width } = Dimensions.get('window');

export function ExpensePieChart({ data, totalExpense }: ExpensePieChartProps) {
  if (data.length === 0) {
    return (
      <ThemedView style={styles.emptyContainer}>
        <ThemedText style={styles.emptyText}>
          Belum ada pengeluaran bulan ini
        </ThemedText>
      </ThemedView>
    );
  }
  
  // Find max for scaling bars
  const maxAmount = Math.max(...data.map(d => d.total));
  
  return (
    <View style={styles.container}>
      {/* Total Summary Card */}
      <View style={styles.totalCard}>
        <ThemedText style={styles.totalLabel}>Total Pengeluaran</ThemedText>
        <ThemedText style={styles.totalAmount}>{formatRupiah(totalExpense)}</ThemedText>
        <ThemedText style={styles.categoryCount}>{data.length} kategori</ThemedText>
      </View>
      
      {/* Category Bars */}
      <View style={styles.barsContainer}>
        {data.map(item => {
          const barWidth = maxAmount > 0 ? (item.total / maxAmount) * 100 : 0;
          
          return (
            <View key={item.category_id} style={styles.barItem}>
              {/* Category Info */}
              <View style={styles.barHeader}>
                <View style={styles.barLeft}>
                  <CategoryIcon
                    icon={item.category_icon}
                    color={item.category_color}
                    size="small"
                  />
                  <ThemedText style={styles.barName} numberOfLines={1}>
                    {item.category_name}
                  </ThemedText>
                </View>
                <View style={styles.barRight}>
                  <ThemedText style={styles.barAmount}>
                    {formatRupiah(item.total)}
                  </ThemedText>
                  <ThemedText style={[styles.barPercent, { color: item.category_color }]}>
                    {item.percentage.toFixed(1)}%
                  </ThemedText>
                </View>
              </View>
              
              {/* Progress Bar */}
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: `${barWidth}%`,
                      backgroundColor: item.category_color,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    marginHorizontal: 16,
    borderRadius: 16,
  },
  emptyText: {
    fontSize: 14,
    color: '#9BA1A6',
  },
  totalCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  totalLabel: {
    fontSize: 13,
    color: '#9BA1A6',
    marginBottom: 4,
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F87171',
    lineHeight: 36,
  },
  categoryCount: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  barsContainer: {
    gap: 12,
  },
  barItem: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 14,
  },
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  barLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  barName: {
    fontSize: 14,
    marginLeft: 10,
    color: '#ECEDEE',
    flex: 1,
  },
  barRight: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  barAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ECEDEE',
  },
  barPercent: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  barTrack: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
});
