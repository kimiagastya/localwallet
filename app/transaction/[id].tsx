// Edit/View Transaction Screen - Dark Mode
import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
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
import { getTransactionById } from '@/database';
import type { TransactionType, Category, TransactionWithCategory } from '@/types';

export default function EditTransactionScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const { updateTransaction, deleteTransaction } = useTransactions();
  const { getCategoriesForType, categories: allCategories } = useCategories();
  
  // Loading state
  const [isLoading, setIsLoading] = useState(true);
  const [transaction, setTransaction] = useState<TransactionWithCategory | null>(null);
  
  // Form state
  const [amount, setAmount] = useState(0);
  const [type, setType] = useState<TransactionType>('expense');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Toast
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as const });
  
  // Load transaction data
  useEffect(() => {
    const loadTransaction = async () => {
      if (!id) return;
      
      try {
        const tx = await getTransactionById(parseInt(id, 10));
        if (tx) {
          setTransaction(tx);
          setAmount(tx.amount);
          setType(tx.type);
          setDate(tx.date);
          setNote(tx.note || '');
          
          // Find and set category
          const cat = allCategories.find(c => c.id === tx.category_id);
          if (cat) setSelectedCategory(cat);
        }
      } catch (error) {
        console.error('Error loading transaction:', error);
        Alert.alert('Error', 'Gagal memuat transaksi');
        router.back();
      } finally {
        setIsLoading(false);
      }
    };
    
    loadTransaction();
  }, [id, allCategories, router]);
  
  // Get categories for selected type
  const categories = getCategoriesForType(type);
  
  // Reset category when type changes (only if current category doesn't match new type)
  useEffect(() => {
    if (selectedCategory && selectedCategory.type !== type) {
      setSelectedCategory(categories[0] || null);
    }
  }, [type, categories, selectedCategory]);
  
  const handleClose = useCallback(() => {
    router.back();
  }, [router]);
  
  const handleSubmit = useCallback(async () => {
    if (!transaction) return;
    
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
      await updateTransaction({
        id: transaction.id,
        amount,
        type,
        category_id: selectedCategory.id,
        date,
        note: note.trim() || undefined,
      });
      
      setToast({
        visible: true,
        message: 'Transaksi berhasil diupdate!',
        type: 'success',
      });
      
      setTimeout(() => {
        router.back();
      }, 800);
    } catch (error) {
      console.error('Error updating transaction:', error);
      Alert.alert('Error', 'Gagal mengupdate transaksi');
    } finally {
      setIsSubmitting(false);
    }
  }, [transaction, amount, type, selectedCategory, date, note, updateTransaction, router]);
  
  const handleDelete = useCallback(() => {
    if (!transaction) return;
    
    Alert.alert(
      'Hapus Transaksi',
      'Yakin ingin menghapus transaksi ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTransaction(transaction.id);
              setToast({
                visible: true,
                message: 'Transaksi berhasil dihapus',
                type: 'success',
              });
              setTimeout(() => {
                router.back();
              }, 500);
            } catch (error) {
              console.error('Error deleting transaction:', error);
              Alert.alert('Error', 'Gagal menghapus transaksi');
            }
          },
        },
      ]
    );
  }, [transaction, deleteTransaction, router]);
  
  if (isLoading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3498DB" />
      </ThemedView>
    );
  }
  
  if (!transaction) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText style={styles.errorText}>Transaksi tidak ditemukan</ThemedText>
      </ThemedView>
    );
  }
  
  const accentColor = type === 'income' ? '#2ECC71' : '#E74C3C';
  
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="arrow-back" size={28} color="#ECEDEE" />
          </TouchableOpacity>
          <ThemedText style={styles.title}>Edit Transaksi</ThemedText>
          <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
            <Ionicons name="trash-outline" size={24} color="#E74C3C" />
          </TouchableOpacity>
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
                {isSubmitting ? 'Menyimpan...' : 'Update'}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  errorText: {
    color: '#9BA1A6',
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
  deleteButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ECEDEE',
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
