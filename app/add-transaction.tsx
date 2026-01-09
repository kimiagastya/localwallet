// Add Transaction Screen (Modal) - Dark Mode
import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { AmountInput } from '@/components/transaction/AmountInput';
import { TypeToggle } from '@/components/transaction/TypeToggle';
import { CategoryGrid } from '@/components/transaction/CategoryPicker';
import { DatePicker } from '@/components/transaction/DatePicker';
import { NoteInput } from '@/components/transaction/NoteInput';
import { Toast } from '@/components/ui/Toast';
import { useTransactions, useCategories } from '@/contexts';
import { getCurrentDate } from '@/utils/date';
import type { TransactionType, Category } from '@/types';

export default function AddTransactionScreen() {
  const router = useRouter();
  
  const { addTransaction } = useTransactions();
  const { getCategoriesForType } = useCategories();
  
  // Form state
  const [amount, setAmount] = useState(0);
  const [type, setType] = useState<TransactionType>('expense');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [date, setDate] = useState(getCurrentDate());
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Toast
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as const });
  
  // Get categories for selected type
  const categories = getCategoriesForType(type);
  
  // Reset category when type changes
  useEffect(() => {
    setSelectedCategory(null);
  }, [type]);
  
  // Auto-select first category
  useEffect(() => {
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0]);
    }
  }, [categories, selectedCategory]);
  
  const handleClose = useCallback(() => {
    router.back();
  }, [router]);
  
  const handleSubmit = useCallback(async () => {
    // Validation
    if (amount <= 0) {
      Alert.alert('Error', 'Masukkan jumlah yang valid');
      return;
    }
    
    if (!selectedCategory) {
      Alert.alert('Error', 'Pilih kategori');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await addTransaction({
        amount,
        type,
        category_id: selectedCategory.id,
        date,
        note: note.trim() || undefined,
      });
      
      setToast({
        visible: true,
        message: 'Transaksi berhasil disimpan!',
        type: 'success',
      });
      
      // Close after short delay
      setTimeout(() => {
        router.back();
      }, 800);
    } catch (error) {
      console.error('Error saving transaction:', error);
      Alert.alert('Error', 'Gagal menyimpan transaksi');
    } finally {
      setIsSubmitting(false);
    }
  }, [amount, type, selectedCategory, date, note, addTransaction, router]);
  
  const accentColor = type === 'income' ? '#2ECC71' : '#E74C3C';
  
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={28} color="#ECEDEE" />
          </TouchableOpacity>
          <ThemedText style={styles.title}>Transaksi Baru</ThemedText>
          <View style={styles.placeholder} />
        </View>
        
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Amount Input */}
            <AmountInput value={amount} onChange={setAmount} type={type} />
            
            {/* Type Toggle */}
            <TypeToggle value={type} onChange={setType} />
            
            {/* Note Input - MOVED BEFORE CATEGORY */}
            <NoteInput value={note} onChange={setNote} />
            
            {/* Category Picker */}
            <View style={styles.section}>
              <ThemedText style={styles.sectionLabel}>Kategori</ThemedText>
              <CategoryGrid
                categories={categories}
                selectedId={selectedCategory?.id || null}
                onSelect={setSelectedCategory}
              />
            </View>
            
            {/* Date Picker */}
            <DatePicker value={date} onChange={setDate} />
          </ScrollView>
          
          {/* Submit Button */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[
                styles.submitButton,
                { backgroundColor: accentColor },
                isSubmitting && styles.submitButtonDisabled,
              ]}
              onPress={handleSubmit}
              disabled={isSubmitting}
              activeOpacity={0.8}
            >
              <Ionicons name="checkmark" size={24} color="#FFF" />
              <ThemedText style={styles.submitText}>
                {isSubmitting ? 'Menyimpan...' : 'Simpan'}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
        
        {/* Toast */}
        <Toast
          message={toast.message}
          type={toast.type}
          visible={toast.visible}
          onHide={() => setToast(prev => ({ ...prev, visible: false }))}
        />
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
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  closeButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ECEDEE',
  },
  placeholder: {
    width: 36,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  section: {
    marginVertical: 16,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    color: '#9BA1A6',
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#1E1E1E',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
