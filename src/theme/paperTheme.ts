import { MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';
import type { MD3Theme } from 'react-native-paper';
import { colors, typography, shape } from './tokens';

/**
 * Font configuration for React Native Paper
 * Maps our design tokens to Paper's font variants
 */
const fontConfig = {
  displayLarge: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.displayLarge,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.displayLarge * typography.lineHeight.tight,
    letterSpacing: 0,
  },
  displayMedium: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.displayMedium,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.displayMedium * typography.lineHeight.tight,
    letterSpacing: 0,
  },
  displaySmall: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.displaySmall,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.displaySmall * typography.lineHeight.tight,
    letterSpacing: 0,
  },
  headlineLarge: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.headlineLarge,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.headlineLarge * typography.lineHeight.normal,
    letterSpacing: 0,
  },
  headlineMedium: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.headlineMedium,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.headlineMedium * typography.lineHeight.normal,
    letterSpacing: 0,
  },
  headlineSmall: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.headlineSmall,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.headlineSmall * typography.lineHeight.normal,
    letterSpacing: 0,
  },
  titleLarge: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.titleLarge,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.fontSize.titleLarge * typography.lineHeight.normal,
    letterSpacing: 0,
  },
  titleMedium: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.titleMedium,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.fontSize.titleMedium * typography.lineHeight.normal,
    letterSpacing: 0.15,
  },
  titleSmall: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.titleSmall,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.fontSize.titleSmall * typography.lineHeight.normal,
    letterSpacing: 0.1,
  },
  bodyLarge: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.bodyLarge,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.bodyLarge * typography.lineHeight.relaxed,
    letterSpacing: 0.5,
  },
  bodyMedium: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.bodyMedium,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.bodyMedium * typography.lineHeight.relaxed,
    letterSpacing: 0.25,
  },
  bodySmall: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.bodySmall,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.bodySmall * typography.lineHeight.relaxed,
    letterSpacing: 0.4,
  },
  labelLarge: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.labelLarge,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.fontSize.labelLarge * typography.lineHeight.normal,
    letterSpacing: 0.1,
  },
  labelMedium: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.labelMedium,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.fontSize.labelMedium * typography.lineHeight.normal,
    letterSpacing: 0.5,
  },
  labelSmall: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.labelSmall,
    fontWeight: typography.fontWeight.medium,
    lineHeight: typography.fontSize.labelSmall * typography.lineHeight.normal,
    letterSpacing: 0.5,
  },
  default: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.bodyMedium,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.fontSize.bodyMedium * typography.lineHeight.normal,
    letterSpacing: 0,
  },
};

/**
 * Light Theme
 * Material Design 3 light color scheme
 */
export const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  // Custom roundness for all components
  roundness: shape.roundness,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    primaryContainer: colors.primaryLight,
    onPrimary: colors.onPrimaryLight,
    onPrimaryContainer: colors.primaryDark,
    secondary: colors.secondary,
    secondaryContainer: colors.secondaryLight,
    onSecondary: colors.onSecondaryLight,
    onSecondaryContainer: colors.secondaryDark,
    tertiary: colors.tertiary,
    tertiaryContainer: colors.tertiaryLight,
    onTertiary: '#FFFFFF',
    onTertiaryContainer: colors.tertiaryDark,
    error: colors.error,
    errorContainer: colors.errorLight,
    onError: '#FFFFFF',
    onErrorContainer: colors.errorDark,
    background: colors.backgroundLight,
    onBackground: colors.onBackgroundLight,
    surface: colors.surfaceLight,
    onSurface: colors.onSurfaceLight,
    surfaceVariant: colors.surfaceVariantLight,
    onSurfaceVariant: colors.onSurfaceVariantLight,
    outline: colors.outlineLight,
    outlineVariant: '#CAC4D0',
    inverseSurface: '#313033',
    inverseOnSurface: '#F4EFF4',
    inversePrimary: '#D0BCFF',
    shadow: '#000000',
    scrim: '#000000',
    surfaceDisabled: 'rgba(28, 27, 31, 0.12)',
    onSurfaceDisabled: 'rgba(28, 27, 31, 0.38)',
    backdrop: 'rgba(50, 47, 55, 0.4)',
    elevation: {
      level0: 'transparent',
      level1: '#F7F2FA',
      level2: '#F2EDF7',
      level3: '#ECE6F0',
      level4: '#EAE4EE',
      level5: '#E6E0E9',
    },
  },
  fonts: configureFonts({ config: fontConfig }),
};

/**
 * Dark Theme
 * Material Design 3 dark color scheme
 */
export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  roundness: shape.roundness,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#D0BCFF',
    primaryContainer: colors.primaryDark,
    onPrimary: colors.primaryDark,
    onPrimaryContainer: colors.primaryLight,
    secondary: '#CCC2DC',
    secondaryContainer: colors.secondaryDark,
    onSecondary: colors.secondaryDark,
    onSecondaryContainer: colors.secondaryLight,
    tertiary: '#EFB8C8',
    tertiaryContainer: colors.tertiaryDark,
    onTertiary: colors.tertiaryDark,
    onTertiaryContainer: colors.tertiaryLight,
    error: '#F2B8B5',
    errorContainer: colors.errorDark,
    onError: colors.errorDark,
    onErrorContainer: colors.errorLight,
    background: colors.backgroundDark,
    onBackground: colors.onBackgroundDark,
    surface: colors.surfaceDark,
    onSurface: colors.onSurfaceDark,
    surfaceVariant: colors.surfaceVariantDark,
    onSurfaceVariant: colors.onSurfaceVariantDark,
    outline: colors.outlineDark,
    outlineVariant: '#49454F',
    inverseSurface: '#E6E1E5',
    inverseOnSurface: '#313033',
    inversePrimary: colors.primary,
    shadow: '#000000',
    scrim: '#000000',
    surfaceDisabled: 'rgba(230, 225, 229, 0.12)',
    onSurfaceDisabled: 'rgba(230, 225, 229, 0.38)',
    backdrop: 'rgba(50, 47, 55, 0.4)',
    elevation: {
      level0: 'transparent',
      level1: '#2B2930',
      level2: '#322F37',
      level3: '#38353E',
      level4: '#3A3740',
      level5: '#3F3B45',
    },
  },
  fonts: configureFonts({ config: fontConfig }),
};
