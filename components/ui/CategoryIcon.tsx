// Category Icon Component with background color
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Map category icon names to Ionicons
const ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  'restaurant': 'restaurant',
  'car': 'car',
  'receipt': 'receipt',
  'bag': 'bag',
  'film': 'film',
  'medical': 'medical',
  'school': 'school',
  'wallet': 'wallet',
  'gift': 'gift',
  'laptop': 'laptop',
  'trending-up': 'trending-up',
  'star': 'star',
  'ellipsis-horizontal': 'ellipsis-horizontal',
  'home': 'home',
  'cafe': 'cafe',
  'airplane': 'airplane',
  'cart': 'cart',
  'card': 'card',
  'cash': 'cash',
  'fitness': 'fitness',
  'game-controller': 'game-controller',
  'book': 'book',
  'build': 'build',
  'briefcase': 'briefcase',
  'pizza': 'pizza',
  'beer': 'beer',
  'bus': 'bus',
  'bicycle': 'bicycle',
  'train': 'train',
};

interface CategoryIconProps {
  icon: string;
  color: string;
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

const SIZES = {
  small: { container: 32, icon: 16 },
  medium: { container: 44, icon: 22 },
  large: { container: 56, icon: 28 },
};

export function CategoryIcon({ icon, color, size = 'medium', style }: CategoryIconProps) {
  const dimensions = SIZES[size];
  const iconName = ICON_MAP[icon] || 'ellipsis-horizontal';
  
  return (
    <View
      style={[
        styles.container,
        {
          width: dimensions.container,
          height: dimensions.container,
          borderRadius: dimensions.container / 2,
          backgroundColor: color + '20', // 20% opacity
        },
        style,
      ]}
    >
      <Ionicons name={iconName} size={dimensions.icon} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

// Export available icons for picker
export const AVAILABLE_ICONS = Object.keys(ICON_MAP);
