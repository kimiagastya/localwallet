// Combined providers export - Dark Mode Only
import React, { ReactNode, useEffect, useState } from 'react';
import { TransactionProvider } from './TransactionContext';
import { CategoryProvider } from './CategoryContext';
import { initializeDatabase } from '@/database';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export { useTransactions, TransactionProvider } from './TransactionContext';
export { useCategories, CategoryProvider } from './CategoryContext';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [isDbReady, setIsDbReady] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        await initializeDatabase();
        setIsDbReady(true);
      } catch (error) {
        console.error('Failed to initialize database:', error);
        setDbError(error instanceof Error ? error.message : 'Unknown error');
      }
    };
    
    init();
  }, []);

  if (dbError) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText style={styles.errorText}>Database Error</ThemedText>
        <ThemedText style={styles.errorMessage}>{dbError}</ThemedText>
      </ThemedView>
    );
  }

  if (!isDbReady) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" color="#4ADE80" />
        <ThemedText style={styles.loadingText}>Memuat data...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <CategoryProvider>
      <TransactionProvider>
        {children}
      </TransactionProvider>
    </CategoryProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#9BA1A6',
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#F87171',
  },
  errorMessage: {
    color: '#9BA1A6',
  },
});
