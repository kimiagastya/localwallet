// Large Amount Input Component - Dark Mode Only
import React, { useState, useCallback } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { formatInputRupiah } from '@/utils/currency';

interface AmountInputProps {
  value: number;
  onChange: (value: number) => void;
  type: 'income' | 'expense';
}

export function AmountInput({ value, onChange, type }: AmountInputProps) {
  const [displayValue, setDisplayValue] = useState(
    value > 0 ? formatInputRupiah(value.toString()) : ''
  );
  
  const handleChangeText = useCallback((text: string) => {
    // Only allow digits
    const digits = text.replace(/\D/g, '');
    
    if (!digits) {
      setDisplayValue('');
      onChange(0);
      return;
    }
    
    const formatted = formatInputRupiah(digits);
    setDisplayValue(formatted);
    onChange(parseInt(digits, 10));
  }, [onChange]);
  
  const handleQuickAmount = useCallback((amount: number) => {
    const newValue = value + amount;
    setDisplayValue(formatInputRupiah(newValue.toString()));
    onChange(newValue);
  }, [value, onChange]);
  
  const accentColor = type === 'income' ? '#4ADE80' : '#F87171';
  
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <ThemedText style={[styles.currency, { color: accentColor }]}>Rp</ThemedText>
        <TextInput
          style={[
            styles.input,
            { borderBottomColor: accentColor },
          ]}
          value={displayValue}
          onChangeText={handleChangeText}
          placeholder="0"
          placeholderTextColor="#4B5563"
          keyboardType="numeric"
          autoFocus
        />
      </View>
      
      {/* Quick amount buttons */}
      <View style={styles.quickAmounts}>
        {[10000, 50000, 100000, 500000].map(amount => (
          <TouchableOpacity
            key={amount}
            style={[styles.quickButton, { borderColor: accentColor + '40' }]}
            onPress={() => handleQuickAmount(amount)}
          >
            <ThemedText style={[styles.quickText, { color: accentColor }]}>
              +{amount >= 1000 ? `${amount / 1000}rb` : amount}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currency: {
    fontSize: 28,
    fontWeight: '600',
    marginRight: 8,
  },
  input: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ECEDEE',
    minWidth: 120,
    textAlign: 'center',
    borderBottomWidth: 2,
    paddingBottom: 8,
  },
  quickAmounts: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    gap: 10,
  },
  quickButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: '#2A2A2A',
  },
  quickText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
