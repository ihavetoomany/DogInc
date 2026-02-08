import React from 'react';
import { View, StyleSheet, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { Appbar, Text, Card, List } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

/**
 * My Resurs Screen
 * Profile and settings screen
 */
export default function MyResursScreen() {
  const accountItems = [
    {
      id: '1',
      title: 'Profile',
      subtitle: 'Email, Phone, Customer ID',
      icon: 'account',
      iconColor: '#4CAF50', // Green
    },
    {
      id: '2',
      title: 'Inbox',
      subtitle: 'Notifications and messages',
      icon: 'bell',
      iconColor: '#FF9500', // Orange
    },
    {
      id: '3',
      title: 'Payment method',
      subtitle: 'Link external accounts',
      icon: 'bank',
      iconColor: '#1976D2', // Blue
    },
    {
      id: '4',
      title: 'KYC',
      subtitle: 'Know Your Customer',
      icon: 'card-account-details',
      iconColor: '#9C27B0', // Purple
    },
    {
      id: '5',
      title: 'Documents',
      subtitle: 'Agreements, Contracts',
      icon: 'file-document',
      iconColor: '#FF9500', // Orange
    },
  ];

  const settingsItems = [
    {
      id: '6',
      title: 'Notification settings',
      subtitle: 'Communication, Marketing',
      icon: 'bell-outline',
      iconColor: '#FF9500', // Orange
    },
    {
      id: '7',
      title: 'Theme',
      subtitle: 'Light, Dark, Auto',
      icon: 'palette',
      iconColor: '#9C27B0', // Purple
    },
    {
      id: '8',
      title: 'Language',
      subtitle: 'English',
      icon: 'web',
      iconColor: '#009688', // Teal
    },
    {
      id: '9',
      title: 'A11y',
      subtitle: 'Accessibility settings',
      icon: 'accessibility',
      iconColor: '#1976D2', // Blue
    },
  ];

  const logoutItem = {
    id: '10',
    title: 'Log out',
    subtitle: 'Sign out of your account',
    icon: 'logout',
    iconColor: '#BA1A1A', // Red
  };

  const renderListItem = (
    item: {
      id: string;
      title: string;
      subtitle: string;
      icon: string;
      iconColor: string;
    },
    isLogout = false
  ) => (
    <Card
      key={item.id}
      style={[styles.listItem, isLogout && styles.logoutItem]}
      mode="outlined"
    >
      <Card.Content style={styles.listItemContent}>
        <View style={styles.listItemLeft}>
          <View
            style={[
              styles.listItemIcon,
              { backgroundColor: item.iconColor },
            ]}
          >
            <MaterialCommunityIcons
              name={item.icon as any}
              size={24}
              color="#FFFFFF"
            />
          </View>
          <View style={styles.listItemText}>
            <Text variant="titleMedium" style={styles.listItemTitle}>
              {item.title}
            </Text>
            <Text variant="bodySmall" style={styles.listItemSubtitle}>
              {item.subtitle}
            </Text>
          </View>
        </View>
        <MaterialCommunityIcons
          name="chevron-right"
          size={24}
          color="rgba(0, 0, 0, 0.4)"
        />
      </Card.Content>
    </Card>
  );

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="My Resurs" />
        <View style={styles.headerIconWrapper}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => console.log('Help')}
            activeOpacity={0.7}
          >
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                name="chat-question"
                size={24}
                color="#000000"
              />
            </View>
          </TouchableOpacity>
        </View>
      </Appbar.Header>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ACCOUNT Section */}
        <View style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionHeader}>
            ACCOUNT
          </Text>
          <View style={styles.listContainer}>
            {accountItems.map((item) => renderListItem(item))}
          </View>
        </View>

        {/* SETTINGS Section */}
        <View style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionHeader}>
            SETTINGS
          </Text>
          <View style={styles.listContainer}>
            {settingsItems.map((item) => renderListItem(item))}
          </View>
        </View>

        {/* Log out */}
        <View style={styles.logoutSection}>
          {renderListItem(logoutItem, true)}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  content: {
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 100 : 80,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    color: 'rgba(0, 0, 0, 0.6)',
    fontWeight: '600',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  listContainer: {
    gap: 8,
  },
  listItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 0,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  logoutItem: {
    marginTop: 8,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  listItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  listItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  listItemText: {
    flex: 1,
  },
  listItemTitle: {
    color: '#000000',
    fontWeight: '600',
    marginBottom: 2,
  },
  listItemSubtitle: {
    color: 'rgba(0, 0, 0, 0.6)',
  },
  logoutSection: {
    marginTop: 8,
  },
  headerIconWrapper: {
    paddingRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
