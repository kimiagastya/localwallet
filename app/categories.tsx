// Category Management Screen - Dark Mode Only
import React, { useState, useCallback } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { CategoryIcon, AVAILABLE_ICONS } from '@/components/ui/CategoryIcon';
import { Toast } from '@/components/ui/Toast';
import { useCategories } from '@/contexts';
import type { Category, TransactionType } from '@/types';

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#DDA0DD',
  '#FF69B4', '#2ECC71', '#F39C12', '#3498DB', '#9B59B6',
  '#E74C3C', '#1ABC9C', '#34495E', '#95A5A6', '#D35400',
];

export default function CategoriesScreen() {
  const router = useRouter();
  
  const { incomeCategories, expenseCategories, addCategory, updateCategory, deleteCategory } = useCategories();
  
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formName, setFormName] = useState('');
  const [formIcon, setFormIcon] = useState('ellipsis-horizontal');
  const [formColor, setFormColor] = useState('#3498DB');
  const [formType, setFormType] = useState<TransactionType>('expense');
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as const });
  
  const handleBack = useCallback(() => {
    router.back();
  }, [router]);
  
  const openAddModal = useCallback((type: TransactionType) => {
    setEditingCategory(null);
    setFormName('');
    setFormIcon('ellipsis-horizontal');
    setFormColor(COLORS[Math.floor(Math.random() * COLORS.length)]);
    setFormType(type);
    setShowModal(true);
  }, []);
  
  const openEditModal = useCallback((category: Category) => {
    setEditingCategory(category);
    setFormName(category.name);
    setFormIcon(category.icon);
    setFormColor(category.color);
    setFormType(category.type);
    setShowModal(true);
  }, []);
  
  const handleSave = useCallback(async () => {
    if (!formName.trim()) {
      Alert.alert('Error', 'Nama kategori harus diisi');
      return;
    }
    
    try {
      if (editingCategory) {
        await updateCategory({
          id: editingCategory.id,
          name: formName.trim(),
          icon: formIcon,
          color: formColor,
        });
        setToast({ visible: true, message: 'Kategori diupdate!', type: 'success' });
      } else {
        await addCategory({
          name: formName.trim(),
          icon: formIcon,
          color: formColor,
          type: formType,
        });
        setToast({ visible: true, message: 'Kategori ditambahkan!', type: 'success' });
      }
      setShowModal(false);
    } catch (error) {
      console.error('Save category error:', error);
      Alert.alert('Error', 'Gagal menyimpan kategori');
    }
  }, [editingCategory, formName, formIcon, formColor, formType, addCategory, updateCategory]);
  
  const handleDelete = useCallback(async (category: Category) => {
    if (category.is_default) {
      Alert.alert('Info', 'Kategori default tidak bisa dihapus');
      return;
    }
    
    Alert.alert(
      'Hapus Kategori',
      `Yakin ingin menghapus kategori "${category.name}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            const result = await deleteCategory(category.id);
            if (result.success) {
              setToast({ visible: true, message: 'Kategori dihapus', type: 'success' });
            } else {
              Alert.alert('Error', result.error || 'Gagal menghapus kategori');
            }
          },
        },
      ]
    );
  }, [deleteCategory]);
  
  const renderCategoryItem = (category: Category) => (
    <TouchableOpacity
      key={category.id}
      style={styles.categoryItem}
      onPress={() => openEditModal(category)}
      onLongPress={() => handleDelete(category)}
    >
      <CategoryIcon icon={category.icon} color={category.color} size="medium" />
      <View style={styles.categoryInfo}>
        <ThemedText style={styles.categoryName}>{category.name}</ThemedText>
        {category.is_default && (
          <ThemedText style={styles.defaultBadge}>Default</ThemedText>
        )}
      </View>
      <Ionicons name="chevron-forward" size={20} color="#6B7280" />
    </TouchableOpacity>
  );
  
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={28} color="#ECEDEE" />
          </TouchableOpacity>
          <ThemedText style={styles.title}>Kelola Kategori</ThemedText>
          <View style={styles.placeholder} />
        </View>
        
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Expense Categories */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText style={styles.sectionTitle}>Pengeluaran</ThemedText>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => openAddModal('expense')}
              >
                <Ionicons name="add" size={20} color="#F87171" />
              </TouchableOpacity>
            </View>
            {expenseCategories.map(renderCategoryItem)}
          </View>
          
          {/* Income Categories */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText style={styles.sectionTitle}>Pemasukan</ThemedText>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => openAddModal('income')}
              >
                <Ionicons name="add" size={20} color="#4ADE80" />
              </TouchableOpacity>
            </View>
            {incomeCategories.map(renderCategoryItem)}
          </View>
          
          <ThemedText style={styles.hint}>
            Tekan lama untuk menghapus kategori custom
          </ThemedText>
        </ScrollView>
        
        {/* Add/Edit Modal */}
        <Modal
          visible={showModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowModal(false)}
        >
          <View style={styles.modalOverlay}>
            <ThemedView style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <ThemedText style={styles.modalTitle}>
                  {editingCategory ? 'Edit Kategori' : 'Tambah Kategori'}
                </ThemedText>
                <TouchableOpacity onPress={() => setShowModal(false)}>
                  <Ionicons name="close" size={24} color="#ECEDEE" />
                </TouchableOpacity>
              </View>
              
              {/* Name Input */}
              <TextInput
                style={styles.input}
                value={formName}
                onChangeText={setFormName}
                placeholder="Nama kategori"
                placeholderTextColor="#6B7280"
              />
              
              {/* Icon Picker */}
              <ThemedText style={styles.label}>Icon</ThemedText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.iconPicker}>
                {AVAILABLE_ICONS.slice(0, 15).map(icon => (
                  <TouchableOpacity
                    key={icon}
                    style={[
                      styles.iconOption,
                      formIcon === icon && { borderColor: formColor, borderWidth: 2 },
                    ]}
                    onPress={() => setFormIcon(icon)}
                  >
                    <CategoryIcon icon={icon} color={formColor} size="small" />
                  </TouchableOpacity>
                ))}
              </ScrollView>
              
              {/* Color Picker */}
              <ThemedText style={styles.label}>Warna</ThemedText>
              <View style={styles.colorPicker}>
                {COLORS.map(color => (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color },
                      formColor === color && styles.colorOptionActive,
                    ]}
                    onPress={() => setFormColor(color)}
                  />
                ))}
              </View>
              
              {/* Save Button */}
              <TouchableOpacity
                style={[styles.saveButton, { backgroundColor: formType === 'income' ? '#16A34A' : '#DC2626' }]}
                onPress={handleSave}
              >
                <ThemedText style={styles.saveButtonText}>Simpan</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          </View>
        </Modal>
        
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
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
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ECEDEE',
  },
  addButton: {
    padding: 8,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  categoryInfo: {
    flex: 1,
    marginLeft: 14,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ECEDEE',
  },
  defaultBadge: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  hint: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1E1E1E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ECEDEE',
  },
  input: {
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    color: '#ECEDEE',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
    color: '#9BA1A6',
  },
  iconPicker: {
    marginBottom: 16,
  },
  iconOption: {
    padding: 10,
    marginRight: 8,
    borderRadius: 10,
    backgroundColor: '#2A2A2A',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  colorOption: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  colorOptionActive: {
    borderWidth: 3,
    borderColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  saveButton: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
