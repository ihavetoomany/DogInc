import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Appbar } from 'react-native-paper';

/**
 * Services Screen
 */
export default function ServicesScreen() {
  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Services" />
      </Appbar.Header>
      <View style={styles.container} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: Platform.OS === 'ios' ? 100 : 80, // Account for translucent tab bar
  },
});
