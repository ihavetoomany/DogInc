/**
 * Design Tokens
 * Single source of truth for brand colors, typography, spacing, and more.
 * Change values here to rebrand the entire app.
 */

// Brand Colors
export const colors = {
  // Primary brand color (used for main CTAs, active states)
  primary: '#6750A4', // Purple
  primaryLight: '#EADDFF',
  primaryDark: '#21005D',

  // Secondary brand color (used for accents, less prominent actions)
  secondary: '#625B71',
  secondaryLight: '#E8DEF8',
  secondaryDark: '#1D192B',

  // Tertiary color (used for contrasting accents)
  tertiary: '#7D5260',
  tertiaryLight: '#FFD8E4',
  tertiaryDark: '#31111D',

  // Error color
  error: '#BA1A1A',
  errorLight: '#FFDAD6',
  errorDark: '#410002',

  // Success color (custom, not in MD3 by default)
  success: '#2E7D32',
  successLight: '#C8E6C9',

  // Background and Surface colors (light mode)
  backgroundLight: '#FFFBFE',
  surfaceLight: '#FFFBFE',
  surfaceVariantLight: '#E7E0EC',
  onSurfaceVariantLight: '#49454F',

  // Background and Surface colors (dark mode)
  backgroundDark: '#1C1B1F',
  surfaceDark: '#1C1B1F',
  surfaceVariantDark: '#49454F',
  onSurfaceVariantDark: '#CAC4D0',

  // Text colors (light mode)
  onPrimaryLight: '#FFFFFF',
  onSecondaryLight: '#FFFFFF',
  onBackgroundLight: '#1C1B1F',
  onSurfaceLight: '#1C1B1F',

  // Text colors (dark mode)
  onPrimaryDark: '#FFFFFF',
  onSecondaryDark: '#FFFFFF',
  onBackgroundDark: '#E6E1E5',
  onSurfaceDark: '#E6E1E5',

  // Outline
  outlineLight: '#79747E',
  outlineDark: '#938F99',
} as const;

// Typography
export const typography = {
  // Font families - change these to rebrand
  fontFamily: {
    regular: 'System', // Uses system font
    medium: 'System',
    bold: 'System',
    // To use custom fonts:
    // regular: 'YourFont-Regular',
    // medium: 'YourFont-Medium',
    // bold: 'YourFont-Bold',
  },

  // Font sizes (Material 3 type scale)
  fontSize: {
    displayLarge: 57,
    displayMedium: 45,
    displaySmall: 36,
    headlineLarge: 32,
    headlineMedium: 28,
    headlineSmall: 24,
    titleLarge: 22,
    titleMedium: 16,
    titleSmall: 14,
    bodyLarge: 16,
    bodyMedium: 14,
    bodySmall: 12,
    labelLarge: 14,
    labelMedium: 12,
    labelSmall: 11,
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },

  // Font weights
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    bold: '700' as const,
  },
} as const;

// Spacing scale (Material 3 uses 4px base unit)
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// Border radius / Roundness
// Material 3 uses shape tokens. Paper has a "roundness" prop.
export const shape = {
  // Global roundness multiplier (Paper theme config)
  roundness: 12, // Default is 4, increase for more rounded corners

  // Component-specific overrides (use in individual components)
  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999, // Fully rounded (pill shape)
  },
} as const;

// Elevation (shadows)
export const elevation = {
  none: 0,
  low: 1,
  medium: 3,
  high: 6,
} as const;

// Animation durations (ms)
export const animation = {
  fast: 150,
  normal: 250,
  slow: 350,
} as const;

// Breakpoints (for responsive design)
export const breakpoints = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
} as const;
