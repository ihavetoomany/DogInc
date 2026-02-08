import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage Adapter for Zustand
 * 
 * NOTE: This uses AsyncStorage which works with Expo Go.
 * For better performance, you can switch to MMKV by:
 * 1. Installing: npx expo install react-native-mmkv
 * 2. Using a development build (expo-dev-client)
 * 3. Replacing this file with the MMKV version
 */

/**
 * AsyncStorage Adapter for Zustand
 * Compatible with Expo Go (no native code required)
 */
export const storageAdapter = {
  getItem: async (name: string): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(name);
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  },
  setItem: async (name: string, value: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(name, value);
    } catch (error) {
      console.error('Error writing to storage:', error);
    }
  },
  removeItem: async (name: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(name);
    } catch (error) {
      console.error('Error removing from storage:', error);
    }
  },
};

// For backward compatibility, export as mmkvAdapter
export const mmkvAdapter = storageAdapter;
