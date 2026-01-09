// Income/Expense Type Toggle Component - Dark Mode Only
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import type { TransactionType } from '@/types';

interface TypeToggleProps {
  value: TransactionType;
  onChange: (value: TransactionType) => void;
}

export function TypeToggle({ value, onChange }: TypeToggleProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.option,
          value === 'expense' && styles.expenseActive,
        ]}
        onPress={() => onChange('expense')}
        activeOpacity={0.7}
      >
        <Ionicons
          name="arrow-up-circle"
          size={22}
          color={value === 'expense' ? '#FFFFFF' : '#F87171'}
        />
        <ThemedText
          style={[
            styles.optionText,
            value === 'expense' && styles.activeText,
          ]}
        >
          Pengeluaran
        </ThemedText>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.option,
          value === 'income' && styles.incomeActive,
        ]}
        onPress={() => onChange('income')}
        activeOpacity={0.7}
      >
        <Ionicons
          name="arrow-down-circle"
          size={22}
          color={value === 'income' ? '#FFFFFF' : '#4ADE80'}
        />
        <ThemedText
          style={[
            styles.optionText,
            value === 'income' && styles.activeText,
          ]}
        >
          Pemasukan
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 16,
  },
  option: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#2A2A2A',
    gap: 8,
  },
  expenseActive: {
    backgroundColor: '#DC2626',
  },
  incomeActive: {
    backgroundColor: '#16A34A',
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#9BA1A6',
  },
  activeText: {
    color: '#FFFFFF',
  },
});
