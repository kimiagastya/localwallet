// Date Picker Component using native DateTimePicker
import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import { formatDateID, getCurrentDate } from '@/utils/date';

interface DatePickerProps {
  value: string; // YYYY-MM-DD format
  onChange: (date: string) => void;
}

export function DatePicker({ value, onChange }: DatePickerProps) {
  const [showPicker, setShowPicker] = useState(false);
  
  // Parse string date to Date object
  const dateValue = value ? new Date(value + 'T00:00:00') : new Date();
  
  const today = getCurrentDate();
  const isToday = value === today;
  
  // Get yesterday date string
  const getYesterday = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().split('T')[0];
  };
  
  const isYesterday = value === getYesterday();
  
  // Handle date change from picker
  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
    
    if (event.type === 'set' && selectedDate) {
      // Format to YYYY-MM-DD for database consistency
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;
      onChange(formattedDate);
    }
  };
  
  // Quick date buttons
  const quickDates = [
    { label: 'Hari ini', date: today },
    { label: 'Kemarin', date: getYesterday() },
  ];
  
  // Determine display text
  const getDisplayText = () => {
    if (isToday) return 'Hari ini';
    if (isYesterday) return 'Kemarin';
    return formatDateID(value, 'long');
  };
  
  return (
    <View style={styles.container}>
      <ThemedText style={styles.label}>Tanggal</ThemedText>
      
      <View style={styles.row}>
        {/* Quick date buttons */}
        {quickDates.map(item => (
          <TouchableOpacity
            key={item.label}
            style={[
              styles.quickButton,
              value === item.date && styles.quickButtonActive,
            ]}
            onPress={() => onChange(item.date)}
          >
            <ThemedText
              style={[
                styles.quickText,
                value === item.date && styles.quickTextActive,
              ]}
            >
              {item.label}
            </ThemedText>
          </TouchableOpacity>
        ))}
        
        {/* Calendar picker button */}
        <TouchableOpacity
          style={[
            styles.calendarButton,
            !isToday && !isYesterday && styles.calendarButtonActive,
          ]}
          onPress={() => setShowPicker(true)}
        >
          <Ionicons
            name="calendar"
            size={18}
            color={!isToday && !isYesterday ? '#FFFFFF' : '#ECEDEE'}
          />
          <ThemedText
            style={[
              styles.calendarText,
              !isToday && !isYesterday && styles.calendarTextActive,
            ]}
          >
            {!isToday && !isYesterday ? formatDateID(value, 'short') : 'Pilih'}
          </ThemedText>
        </TouchableOpacity>
      </View>
      
      {/* Selected date display */}
      <View style={styles.selectedContainer}>
        <Ionicons name="calendar-outline" size={16} color="#9BA1A6" />
        <ThemedText style={styles.selectedText}>
          {getDisplayText()}
        </ThemedText>
      </View>
      
      {/* Native DateTimePicker */}
      {showPicker && (
        <DateTimePicker
          value={dateValue}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          maximumDate={new Date()} // Cannot select future dates
          themeVariant="dark"
        />
      )}
      
      {/* iOS Done button */}
      {showPicker && Platform.OS === 'ios' && (
        <TouchableOpacity
          style={styles.doneButton}
          onPress={() => setShowPicker(false)}
        >
          <ThemedText style={styles.doneText}>Selesai</ThemedText>
        </TouchableOpacity>
      )}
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
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  quickButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#2A2A2A',
  },
  quickButtonActive: {
    backgroundColor: '#3498DB',
  },
  quickText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#ECEDEE',
  },
  quickTextActive: {
    color: '#FFFFFF',
  },
  calendarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#2A2A2A',
    gap: 6,
  },
  calendarButtonActive: {
    backgroundColor: '#3498DB',
  },
  calendarText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#ECEDEE',
  },
  calendarTextActive: {
    color: '#FFFFFF',
  },
  selectedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  selectedText: {
    fontSize: 13,
    color: '#9BA1A6',
  },
  doneButton: {
    alignSelf: 'flex-end',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#3498DB',
    borderRadius: 8,
    marginTop: 10,
  },
  doneText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
