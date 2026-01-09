/**
 * Theme constants for LocalWallet
 * Colors and fonts for light and dark mode
 */

import { Platform } from 'react-native';

// Primary colors
const PRIMARY_GREEN = '#2ECC71';
const PRIMARY_RED = '#E74C3C';
const PRIMARY_BLUE = '#3498DB';

const tintColorLight = PRIMARY_GREEN;
const tintColorDark = '#4ADE80';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#F5F5F5',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    card: '#FFFFFF',
    border: '#E5E5E5',
    success: PRIMARY_GREEN,
    danger: PRIMARY_RED,
    info: PRIMARY_BLUE,
  },
  dark: {
    text: '#ECEDEE',
    background: '#121212',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    card: '#1E1E1E',
    border: '#333333',
    success: '#4ADE80',
    danger: '#F87171',
    info: '#60A5FA',
  },
};

// Category colors palette
export const CategoryColors = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Sky Blue
  '#96CEB4', // Sage
  '#DDA0DD', // Plum
  '#FF69B4', // Hot Pink
  '#2ECC71', // Green
  '#F39C12', // Orange
  '#3498DB', // Blue
  '#9B59B6', // Purple
  '#E74C3C', // Crimson
  '#1ABC9C', // Turquoise
  '#34495E', // Dark Grey
  '#95A5A6', // Grey
  '#D35400', // Pumpkin
];

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// Spacing constants
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Border radius
export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};
