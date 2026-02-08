import { useTheme } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';

/**
 * Typed theme hook
 * Use this instead of useTheme() from react-native-paper to get full type safety.
 *
 * @example
 * const theme = useAppTheme();
 * const bgColor = theme.colors.primary;
 */
export const useAppTheme = () => useTheme<MD3Theme>();

// Re-export the theme type for convenience
export type AppTheme = MD3Theme;
