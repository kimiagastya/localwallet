// Month Selector Component - Dark Mode Only
import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Modal, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { getMonthName, generateMonthOptions } from '@/utils/date';

interface MonthSelectorProps {
  month: number;
  year: number;
  onChange: (month: number, year: number) => void;
}

export function MonthSelector({ month, year, onChange }: MonthSelectorProps) {
  const [showPicker, setShowPicker] = useState(false);
  
  const displayText = `${getMonthName(month)} ${year}`;
  
  const handlePrevMonth = () => {
    if (month === 0) {
      onChange(11, year - 1);
    } else {
      onChange(month - 1, year);
    }
  };
  
  const handleNextMonth = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    // Don't go beyond current month
    if (year === currentYear && month >= currentMonth) return;
    
    if (month === 11) {
      onChange(0, year + 1);
    } else {
      onChange(month + 1, year);
    }
  };
  
  const isCurrentMonth = () => {
    const now = new Date();
    return month === now.getMonth() && year === now.getFullYear();
  };
  
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.navButton}
        onPress={handlePrevMonth}
      >
        <Ionicons name="chevron-back" size={24} color="#ECEDEE" />
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.monthDisplay}
        onPress={() => setShowPicker(true)}
      >
        <ThemedText style={styles.monthText}>{displayText}</ThemedText>
        <Ionicons name="chevron-down" size={18} color="#9BA1A6" />
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.navButton,
          isCurrentMonth() && styles.navButtonDisabled,
        ]}
        onPress={handleNextMonth}
        disabled={isCurrentMonth()}
      >
        <Ionicons
          name="chevron-forward"
          size={24}
          color={isCurrentMonth() ? '#4B5563' : '#ECEDEE'}
        />
      </TouchableOpacity>
      
      {/* Month picker modal */}
      <Modal
        visible={showPicker}
        transparent
        animationType="fade"
        onRequestClose={() => setShowPicker(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowPicker(false)}
        >
          <ThemedView style={styles.modalContent}>
            <ThemedText style={styles.modalTitle}>Pilih Bulan</ThemedText>
            <ScrollView style={styles.monthList}>
              {generateMonthOptions(2020).map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.monthOption,
                    option.month === month && option.year === year && styles.monthOptionActive,
                  ]}
                  onPress={() => {
                    onChange(option.month, option.year);
                    setShowPicker(false);
                  }}
                >
                  <ThemedText
                    style={[
                      styles.monthOptionText,
                      option.month === month && option.year === year && styles.monthOptionTextActive,
                    ]}
                  >
                    {option.label}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </ThemedView>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  monthDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    gap: 8,
  },
  monthText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ECEDEE',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    maxHeight: '60%',
    borderRadius: 20,
    padding: 20,
    backgroundColor: '#1E1E1E',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
    color: '#ECEDEE',
  },
  monthList: {
    maxHeight: 300,
  },
  monthOption: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  monthOptionActive: {
    backgroundColor: '#3498DB',
  },
  monthOptionText: {
    fontSize: 15,
    textAlign: 'center',
    color: '#ECEDEE',
  },
  monthOptionTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
