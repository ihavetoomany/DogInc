import React from 'react';
import { View, StyleSheet, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { Appbar, Text, Card } from 'react-native-paper';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

/**
 * Services Screen
 * Shows available financial services and accounts
 */
export default function ServicesScreen() {
  const services = [
    {
      id: '1',
      title: 'Resurs Family',
      label: 'Available credit',
      value: '15 000 SEK',
      icon: 'heart',
      iconColor: '#1976D2', // Blue
    },
    {
      id: '2',
      title: 'Senior Savings',
      label: 'Savings Balance',
      value: '120 450 SEK',
      icon: 'star',
      iconColor: '#009688', // Teal-green
    },
    {
      id: '3',
      title: 'House Renovation',
      label: 'Remaining Balance',
      value: '255 000 SEK',
      icon: 'home',
      iconColor: '#FF9500', // Orange
    },
  ];

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Services" />
        <View style={styles.headerIconWrapper}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => console.log('Add Service')}
            activeOpacity={0.7}
          >
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                name="plus"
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
        <View style={styles.servicesList}>
          {services.map((service) => (
            <Card key={service.id} style={styles.serviceCard} mode="outlined">
              <Card.Content style={styles.serviceContent}>
                {/* Row 1: Icon and Title */}
                <View style={styles.row1}>
                  <View
                    style={[
                      styles.iconCircle,
                      { backgroundColor: service.iconColor },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name={service.icon as any}
                      size={28}
                      color="#FFFFFF"
                    />
                  </View>
                  <View style={styles.titleContainer}>
                    <Text variant="titleLarge" style={styles.serviceTitle}>
                      {service.title}
                    </Text>
                  </View>
                </View>

                {/* Row 2: Label and Amount */}
                <View style={styles.row2}>
                  <Text variant="bodyMedium" style={styles.serviceLabel}>
                    {service.label}
                  </Text>
                  <Text variant="headlineMedium" style={styles.serviceValue}>
                    {service.value}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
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
  servicesList: {
    gap: 12,
  },
  serviceCard: {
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
  serviceContent: {
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  row1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  titleContainer: {
    flex: 1,
  },
  serviceTitle: {
    color: '#000000',
    fontWeight: '700',
  },
  row2: {
    alignItems: 'flex-start',
    paddingLeft: 0,
    marginTop: 8,
  },
  serviceLabel: {
    color: 'rgba(0, 0, 0, 0.6)',
    textAlign: 'left',
  },
  serviceValue: {
    color: '#000000',
    fontWeight: '700',
    marginTop: 0,
    textAlign: 'left',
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
