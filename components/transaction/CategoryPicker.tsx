// Category Picker Component - Dark Mode Only
import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { CategoryIcon } from '@/components/ui/CategoryIcon';
import type { Category } from '@/types';

interface CategoryPickerProps {
  categories: Category[];
  selectedId: number | null;
  onSelect: (category: Category) => void;
}

export function CategoryPicker({ categories, selectedId, onSelect }: CategoryPickerProps) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>Kategori</ThemedText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map(category => {
          const isSelected = category.id === selectedId;
          return (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                isSelected && { borderColor: category.color, borderWidth: 2 },
              ]}
              onPress={() => onSelect(category)}
              activeOpacity={0.7}
            >
              <CategoryIcon
                icon={category.icon}
                color={category.color}
                size="medium"
              />
              <ThemedText
                style={[
                  styles.categoryName,
                  isSelected && { color: category.color, fontWeight: '700' },
                ]}
                numberOfLines={1}
              >
                {category.name}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

// Grid version for full screen picker
export function CategoryGrid({ categories, selectedId, onSelect }: CategoryPickerProps) {
  return (
    <View style={styles.gridContainer}>
      {categories.map(category => {
        const isSelected = category.id === selectedId;
        return (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.gridItem,
              isSelected && { borderColor: category.color, borderWidth: 2 },
            ]}
            onPress={() => onSelect(category)}
            activeOpacity={0.7}
          >
            <CategoryIcon
              icon={category.icon}
              color={category.color}
              size="large"
            />
            <ThemedText
              style={[
                styles.gridCategoryName,
                isSelected && { color: category.color, fontWeight: '700' },
              ]}
              numberOfLines={1}
            >
              {category.name}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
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
  scrollContent: {
    paddingRight: 16,
    gap: 10,
  },
  categoryItem: {
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    padding: 12,
    width: 90,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  categoryName: {
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
    color: '#ECEDEE',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    borderRadius: 16,
    padding: 16,
    width: '30%',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  gridCategoryName: {
    fontSize: 12,
    marginTop: 10,
    textAlign: 'center',
    color: '#ECEDEE',
  },
});
