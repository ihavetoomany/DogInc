import React from 'react';
import { View, StyleSheet, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { Appbar, Text, Card } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

/**
 * Payments Screen
 * Shows total amount to pay and list of invoices
 */
export default function PaymentsScreen() {
  // Sample invoice data
  const invoices = [
    {
      id: '1',
      company: 'BauhausOCT',
      date: 'nov. 7, 2025',
      amount: '726 kr',
      status: 'Overdue',
      isOverdue: true,
    },
    {
      id: '2',
      company: 'Netonnet22OCT',
      date: 'oct. 22, 2025',
      amount: '1 234 kr',
      status: 'Overdue',
      isOverdue: true,
    },
    {
      id: '3',
      company: 'ResursOCT',
      date: 'dec. 15, 2025',
      amount: '2 129 kr',
      status: 'Due soon',
      isOverdue: false,
    },
  ];

  // Handled (paid) invoices from previous months
  const handledInvoices = [
    // September invoices (1 month ago)
    {
      id: 'h1',
      company: 'BauhausSEP',
      date: 'sep. 12, 2025',
      amount: '945 kr',
      status: 'Paid',
      isPaid: true,
    },
    {
      id: 'h2',
      company: 'Netonnet22SEP',
      date: 'sep. 5, 2025',
      amount: '1 523 kr',
      status: 'Paid',
      isPaid: true,
    },
    {
      id: 'h3',
      company: 'ResursSEP',
      date: 'sep. 18, 2025',
      amount: '2 045 kr',
      status: 'Paid',
      isPaid: true,
    },
    // August invoices (2 months ago)
    {
      id: 'h4',
      company: 'BauhausAUG',
      date: 'aug. 14, 2025',
      amount: '876 kr',
      status: 'Paid',
      isPaid: true,
    },
    {
      id: 'h5',
      company: 'Netonnet22AUG',
      date: 'aug. 7, 2025',
      amount: '1 389 kr',
      status: 'Paid',
      isPaid: true,
    },
    {
      id: 'h6',
      company: 'ResursAUG',
      date: 'aug. 21, 2025',
      amount: '1 912 kr',
      status: 'Paid',
      isPaid: true,
    },
    // July invoices (3 months ago)
    {
      id: 'h7',
      company: 'BauhausJUL',
      date: 'jul. 15, 2025',
      amount: '892 kr',
      status: 'Paid',
      isPaid: true,
    },
    {
      id: 'h8',
      company: 'Netonnet22JUL',
      date: 'jul. 8, 2025',
      amount: '1 456 kr',
      status: 'Paid',
      isPaid: true,
    },
    {
      id: 'h9',
      company: 'ResursJUL',
      date: 'jul. 22, 2025',
      amount: '1 987 kr',
      status: 'Paid',
      isPaid: true,
    },
  ];

  const totalAmount = '4 089 SEK';
  const overdueCount = invoices.filter((inv) => inv.isOverdue).length;

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Payments" />
        <View style={styles.headerIconWrapper}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => console.log('Notifications')}
            activeOpacity={0.7}
          >
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons
                name="bell"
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
        {/* Top Summary Box */}
        <View style={styles.summaryContainer}>
          <LinearGradient
            colors={['#C85A3A', '#D46B4A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.summaryGradient}
          >
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>To pay</Text>
              <Text style={styles.summaryAmount}>{totalAmount}</Text>
              {overdueCount > 0 && (
                <Text style={styles.summaryOverdue}>
                  {overdueCount} {overdueCount === 1 ? 'invoice' : 'invoices'} overdue
                </Text>
              )}
            </View>
          </LinearGradient>
        </View>

        {/* Invoice List */}
        <View style={styles.invoiceList}>
          {invoices.map((invoice) => (
            <Card
              key={invoice.id}
              style={styles.invoiceCard}
              mode="outlined"
            >
              <Card.Content style={styles.invoiceContent}>
                {/* Left: Icon */}
                <View style={styles.iconContainer}>
                  <View style={styles.iconBackground}>
                    <MaterialCommunityIcons
                      name="file-document-outline"
                      size={24}
                      color="#FFFFFF"
                    />
                  </View>
                </View>

                {/* Middle: Company and Date */}
                <View style={styles.invoiceInfo}>
                  <Text variant="titleMedium" style={styles.companyName}>
                    {invoice.company}
                  </Text>
                  <Text variant="bodySmall" style={styles.invoiceDate}>
                    {invoice.date}
                  </Text>
                </View>

                {/* Right: Amount and Status */}
                <View style={styles.invoiceRight}>
                  <Text variant="titleMedium" style={styles.invoiceAmount}>
                    {invoice.amount}
                  </Text>
                  <Text
                    variant="bodySmall"
                    style={[
                      styles.invoiceStatus,
                      invoice.isOverdue && styles.invoiceStatusOverdue,
                    ]}
                  >
                    {invoice.status}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Handled Section */}
        <View style={styles.handledSection}>
          <Text variant="titleMedium" style={styles.sectionHeader}>
            Handled
          </Text>
          <View style={styles.invoiceList}>
            {handledInvoices.map((invoice) => (
              <Card
                key={invoice.id}
                style={styles.invoiceCard}
                mode="outlined"
              >
                <Card.Content style={styles.invoiceContent}>
                  {/* Left: Icon */}
                  <View style={styles.iconContainer}>
                    <View style={styles.iconBackgroundHandled}>
                      <MaterialCommunityIcons
                        name="file-check-outline"
                        size={24}
                        color="#FFFFFF"
                      />
                    </View>
                  </View>

                  {/* Middle: Company and Date */}
                  <View style={styles.invoiceInfo}>
                    <Text
                      variant="titleMedium"
                      style={styles.companyNameHandled}
                    >
                      {invoice.company}
                    </Text>
                    <Text
                      variant="bodySmall"
                      style={styles.invoiceDateHandled}
                    >
                      {invoice.date}
                    </Text>
                  </View>

                  {/* Right: Amount and Status */}
                  <View style={styles.invoiceRight}>
                    <Text
                      variant="titleMedium"
                      style={styles.invoiceAmountHandled}
                    >
                      {invoice.amount}
                    </Text>
                    <Text variant="bodySmall" style={styles.invoiceStatusPaid}>
                      {invoice.status}
                    </Text>
                  </View>
                </Card.Content>
              </Card>
            ))}
          </View>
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
    paddingHorizontal: 16,
    paddingBottom: Platform.OS === 'ios' ? 100 : 80,
  },
  summaryContainer: {
    borderRadius: 12,
    marginBottom: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  summaryGradient: {
    borderRadius: 12,
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  summaryContent: {
    minHeight: 140,
    justifyContent: 'center',
  },
  summaryLabel: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 8,
  },
  summaryAmount: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    lineHeight: 48,
  },
  summaryOverdue: {
    fontSize: 16,
    color: '#FFB74D',
    fontWeight: '500',
  },
  invoiceList: {
    gap: 12,
  },
  invoiceCard: {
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
  invoiceContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  iconContainer: {
    marginRight: 16,
  },
  iconBackground: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#D46B4A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  invoiceInfo: {
    flex: 1,
    marginRight: 16,
  },
  companyName: {
    color: '#000000',
    fontWeight: '600',
    marginBottom: 4,
  },
  invoiceDate: {
    color: 'rgba(0, 0, 0, 0.6)',
  },
  invoiceRight: {
    alignItems: 'flex-end',
  },
  invoiceAmount: {
    color: '#000000',
    fontWeight: '600',
    marginBottom: 4,
  },
  invoiceStatus: {
    color: 'rgba(0, 0, 0, 0.6)',
  },
  invoiceStatusOverdue: {
    color: '#FF9500',
    fontWeight: '500',
  },
  handledSection: {
    marginTop: 32,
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
  sectionHeader: {
    color: '#000000',
    fontWeight: '600',
    marginBottom: 16,
    fontSize: 18,
  },
  iconBackgroundHandled: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#34C759',
    justifyContent: 'center',
    alignItems: 'center',
  },
  companyNameHandled: {
    color: 'rgba(0, 0, 0, 0.6)',
    fontWeight: '600',
    marginBottom: 4,
  },
  invoiceDateHandled: {
    color: 'rgba(0, 0, 0, 0.4)',
  },
  invoiceAmountHandled: {
    color: 'rgba(0, 0, 0, 0.6)',
    fontWeight: '600',
    marginBottom: 4,
  },
  invoiceStatusPaid: {
    color: '#34C759',
    fontWeight: '500',
  },
});
