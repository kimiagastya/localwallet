// Backup/Restore utility functions
// Using new File/Directory API from expo-file-system v54+
import { File, Paths } from 'expo-file-system/next';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import { Alert } from 'react-native';

import {
  getAllTransactionsRaw,
  getAllCategoriesRaw,
  bulkInsertTransactions,
  bulkInsertCategories,
} from '@/database';
import { getDatabase } from '@/database';
import type { BackupData } from '@/types';

const BACKUP_VERSION = '1.0';

/**
 * Export all data to JSON file and share
 */
export async function exportData(): Promise<void> {
  try {
    // Gather all data
    const [transactions, categories] = await Promise.all([
      getAllTransactionsRaw(),
      getAllCategoriesRaw(),
    ]);
    
    const backupData: BackupData = {
      version: BACKUP_VERSION,
      exported_at: new Date().toISOString(),
      categories,
      transactions,
    };
    
    // Create filename with date
    const date = new Date().toISOString().split('T')[0];
    const filename = `localwallet_backup_${date}.json`;
    
    // Use new File API
    const file = new File(Paths.cache, filename);
    await file.write(JSON.stringify(backupData, null, 2));
    
    // Check if sharing is available
    const isAvailable = await Sharing.isAvailableAsync();
    
    if (isAvailable) {
      await Sharing.shareAsync(file.uri, {
        mimeType: 'application/json',
        dialogTitle: 'Simpan Backup LocalWallet',
      });
    } else {
      Alert.alert(
        'Backup Berhasil',
        `File disimpan di: ${file.uri}`,
        [{ text: 'OK' }]
      );
    }
  } catch (error) {
    console.error('Export error:', error);
    throw error;
  }
}

/**
 * Import data from backup file
 */
export async function importData(): Promise<boolean> {
  try {
    // Pick document
    const result = await DocumentPicker.getDocumentAsync({
      type: 'application/json',
      copyToCacheDirectory: true,
    });
    
    if (result.canceled) {
      return false;
    }
    
    const pickedFile = result.assets[0];
    
    // Read file content using new File API
    const file = new File(pickedFile.uri);
    const content = await file.text();
    
    // Parse JSON
    const backupData: BackupData = JSON.parse(content);
    
    // Validate structure
    if (!validateBackupData(backupData)) {
      Alert.alert('Error', 'Format file backup tidak valid');
      return false;
    }
    
    // Clear existing data and import
    const db = await getDatabase();
    
    // Delete all transactions first (foreign key constraint)
    await db.runAsync('DELETE FROM transactions');
    await db.runAsync('DELETE FROM categories');
    
    // Import categories
    if (backupData.categories && backupData.categories.length > 0) {
      await bulkInsertCategories(backupData.categories);
    }
    
    // Import transactions
    if (backupData.transactions && backupData.transactions.length > 0) {
      await bulkInsertTransactions(backupData.transactions);
    }
    
    return true;
  } catch (error) {
    console.error('Import error:', error);
    throw error;
  }
}

/**
 * Validate backup data structure
 */
function validateBackupData(data: any): data is BackupData {
  if (!data || typeof data !== 'object') return false;
  if (typeof data.version !== 'string') return false;
  if (!Array.isArray(data.categories)) return false;
  if (!Array.isArray(data.transactions)) return false;
  
  // Basic validation of categories
  for (const cat of data.categories) {
    if (!cat.name || !cat.icon || !cat.color || !cat.type) {
      return false;
    }
  }
  
  // Basic validation of transactions
  for (const tx of data.transactions) {
    if (typeof tx.amount !== 'number' || !tx.type || !tx.category_id || !tx.date) {
      return false;
    }
  }
  
  return true;
}
