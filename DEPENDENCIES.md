# Dependencies Rationale

## Runtime Dependencies

- **expo** - Expo SDK, managed workflow for React Native
- **expo-router** - File-based routing for Expo (Next.js-style navigation)
- **react-native-paper** - Material Design 3 component library for React Native
- **react-native-vector-icons** - Icon fonts for React Native (used by Paper)
- **react-native-safe-area-context** - Safe area insets handling (required by Router + Paper)
- **react-native-screens** - Native navigation primitives (required by Router)
- **react-native-gesture-handler** - Touch & gesture system (required by Paper animations)
- **react-native-reanimated** - High-performance animations (required by Paper)
- **expo-linking** - Deep linking support (required by Router)
- **expo-constants** - Access to app manifest constants
- **expo-status-bar** - StatusBar component
- **@react-native-community/slider** - Slider component (optional Paper dependency)
- **@tanstack/react-query** - Server state & cache management with auto-refetching
- **zustand** - Minimalist local/UI state management
- **react-native-mmkv** - Fast key-value storage (10-30x faster than AsyncStorage)
- **expo-sqlite** - SQLite database for Expo
- **drizzle-orm** - TypeScript-first ORM with zero runtime overhead

## Dev Dependencies

- **typescript** - Type safety
- **@types/react** - React type definitions
- **eslint** - Code linting
- **@typescript-eslint/eslint-plugin** - TypeScript linting rules
- **@typescript-eslint/parser** - TypeScript parser for ESLint
- **prettier** - Code formatting
- **eslint-config-prettier** - Disables ESLint rules that conflict with Prettier
- **eslint-plugin-prettier** - Runs Prettier as an ESLint rule
- **jest** - Testing framework (Expo default)
- **@testing-library/react-native** - React Native testing utilities
- **@testing-library/jest-native** - Custom matchers for React Native
- **drizzle-kit** - Drizzle ORM CLI for migrations & schema management
