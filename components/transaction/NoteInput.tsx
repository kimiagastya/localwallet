// Note Input Component - Dark Mode Only
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

interface NoteInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function NoteInput({
  value,
  onChange,
  placeholder = 'Tambah catatan (opsional)...',
}: NoteInputProps) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>Catatan</ThemedText>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#6B7280"
        multiline
        maxLength={200}
      />
      <ThemedText style={styles.counter}>{value.length}/200</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    color: '#9BA1A6',
  },
  input: {
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    minHeight: 80,
    textAlignVertical: 'top',
    color: '#ECEDEE',
  },
  counter: {
    fontSize: 11,
    color: '#6B7280',
    textAlign: 'right',
    marginTop: 6,
  },
});
