// Settings Screen - Dark Mode Only
import React, { useState, useCallback } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Toast } from '@/components/ui/Toast';
import { useCategories } from '@/contexts';
import { resetDatabase } from '@/database';
import { exportData, importData } from '@/utils/backup';

export default function SettingsScreen() {
  const router = useRouter();
  
  const { categories, refreshCategories } = useCategories();
  
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' as const });
  
  // Handle backup export
  const handleExport = useCallback(async () => {
    setIsExporting(true);
    try {
      await exportData();
      setToast({
        visible: true,
        message: 'Data berhasil diekspor!',
        type: 'success',
      });
    } catch (error) {
      console.error('Export error:', error);
      Alert.alert('Error', 'Gagal mengekspor data');
    } finally {
      setIsExporting(false);
    }
  }, []);
  
  // Handle backup import
  const handleImport = useCallback(async () => {
    Alert.alert(
      'Import Data',
      'Data yang ada akan diganti dengan data dari backup. Lanjutkan?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Lanjutkan',
          onPress: async () => {
            setIsImporting(true);
            try {
              const success = await importData();
              if (success) {
                await refreshCategories();
                setToast({
                  visible: true,
                  message: 'Data berhasil diimpor!',
                  type: 'success',
                });
              }
            } catch (error) {
              console.error('Import error:', error);
              Alert.alert('Error', 'Gagal mengimpor data');
            } finally {
              setIsImporting(false);
            }
          },
        },
      ]
    );
  }, [refreshCategories]);
  
  // Handle reset data
  const handleReset = useCallback(() => {
    Alert.alert(
      'Reset Data',
      'PERHATIAN: Semua data transaksi dan kategori akan dihapus permanen!',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Lanjutkan',
          style: 'destructive',
          onPress: () => {
            // Second confirmation
            Alert.alert(
              'Konfirmasi Akhir',
              'Ketik "HAPUS" untuk mengkonfirmasi penghapusan semua data.',
              [
                { text: 'Batal', style: 'cancel' },
                {
                  text: 'HAPUS SEMUA',
                  style: 'destructive',
                  onPress: async () => {
                    try {
                      await resetDatabase();
                      await refreshCategories();
                      setToast({
                        visible: true,
                        message: 'Data berhasil direset',
                        type: 'success',
                      });
                    } catch (error) {
                      console.error('Reset error:', error);
                      Alert.alert('Error', 'Gagal mereset data');
                    }
                  },
                },
              ]
            );
          },
        },
      ]
    );
  }, [refreshCategories]);
  
  const navigateToCategories = useCallback(() => {
    router.push('/categories');
  }, [router]);
  
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText style={styles.title}>Pengaturan</ThemedText>
        </View>
        
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Category Management */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Kategori</ThemedText>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={navigateToCategories}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#3498DB20' }]}>
                  <Ionicons name="grid" size={20} color="#60A5FA" />
                </View>
                <View>
                  <ThemedText style={styles.menuTitle}>Kelola Kategori</ThemedText>
                  <ThemedText style={styles.menuSubtitle}>
                    {categories.length} kategori
                  </ThemedText>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
          
          {/* Data Management */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Data</ThemedText>
            
            {/* Export */}
            <TouchableOpacity
              style={styles.menuItem}
              onPress={handleExport}
              disabled={isExporting}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#4ADE8020' }]}>
                  <Ionicons name="download-outline" size={20} color="#4ADE80" />
                </View>
                <View>
                  <ThemedText style={styles.menuTitle}>Backup Data</ThemedText>
                  <ThemedText style={styles.menuSubtitle}>
                    Ekspor ke file JSON
                  </ThemedText>
                </View>
              </View>
              {isExporting ? (
                <ThemedText style={styles.loadingText}>...</ThemedText>
              ) : (
                <Ionicons name="chevron-forward" size={20} color="#6B7280" />
              )}
            </TouchableOpacity>
            
            {/* Import */}
            <TouchableOpacity
              style={styles.menuItem}
              onPress={handleImport}
              disabled={isImporting}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#FBBF2420' }]}>
                  <Ionicons name="upload-outline" size={20} color="#FBBF24" />
                </View>
                <View>
                  <ThemedText style={styles.menuTitle}>Restore Data</ThemedText>
                  <ThemedText style={styles.menuSubtitle}>
                    Impor dari file backup
                  </ThemedText>
                </View>
              </View>
              {isImporting ? (
                <ThemedText style={styles.loadingText}>...</ThemedText>
              ) : (
                <Ionicons name="chevron-forward" size={20} color="#6B7280" />
              )}
            </TouchableOpacity>
            
            {/* Reset */}
            <TouchableOpacity
              style={styles.menuItem}
              onPress={handleReset}
            >
              <View style={styles.menuLeft}>
                <View style={[styles.iconContainer, { backgroundColor: '#F8717120' }]}>
                  <Ionicons name="trash-outline" size={20} color="#F87171" />
                </View>
                <View>
                  <ThemedText style={styles.menuTitle}>Reset Data</ThemedText>
                  <ThemedText style={styles.menuSubtitle}>
                    Hapus semua data
                  </ThemedText>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>
          
          {/* App Info */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Tentang</ThemedText>
            <View style={styles.infoCard}>
              <ThemedText style={styles.appName}>LocalWallet</ThemedText>
              <ThemedText style={styles.appVersion}>Versi 1.0.0</ThemedText>
              <ThemedText style={styles.appDesc}>
                Aplikasi pencatat keuangan pribadi yang 100% offline.
                Data Anda tersimpan aman di perangkat.
              </ThemedText>
            </View>
          </View>
        </ScrollView>
        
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
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECEDEE',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  section: {
    marginTop: 8,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1E1E1E',
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ECEDEE',
  },
  menuSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  loadingText: {
    fontSize: 14,
    color: '#6B7280',
  },
  infoCard: {
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ECEDEE',
  },
  appVersion: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  appDesc: {
    fontSize: 13,
    color: '#9BA1A6',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 20,
  },
});
