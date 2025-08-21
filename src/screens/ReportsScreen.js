import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, globalStyles } from '../styles/globalStyles';

// Mock data for reports
const mockData = {
  income: {
    total: 15400,
    categories: [
      { name: 'Brand Deals', amount: 8500, percentage: 55 },
      { name: 'Consulting', amount: 4200, percentage: 27 },
      { name: 'Ad Revenue', amount: 2700, percentage: 18 },
    ],
  },
  expenses: {
    total: 3200,
    categories: [
      { name: 'Software', amount: 1200, percentage: 38 },
      { name: 'Equipment', amount: 850, percentage: 27 },
      { name: 'Travel', amount: 650, percentage: 20 },
      { name: 'Other', amount: 500, percentage: 15 },
    ],
  },
  taxes: {
    federalOwed: 3850,
    stateOwed: 770,
    totalSetAside: 4620,
    nextPayment: 2500,
  },
  period: 'Q4 2024',
};

export default function ReportsScreen({ navigation }) {
  const [selectedPeriod, setSelectedPeriod] = useState('Q4 2024');

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const handleExport = (format) => {
    Alert.alert(
      'Export Report',
      `This would export your ${selectedPeriod} data in ${format.toUpperCase()} format. For now, this is just a placeholder.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Export', onPress: () => console.log(`Exporting as ${format}`) },
      ]
    );
  };

  const netIncome = mockData.income.total - mockData.expenses.total;
  const taxRate = ((mockData.taxes.federalOwed + mockData.taxes.stateOwed) / netIncome * 100).toFixed(1);

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={[globalStyles.container, globalStyles.screenPadding]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Reports & Exports</Text>
          <TouchableOpacity 
            style={styles.shareButton}
            onPress={() => {
              Alert.alert('Share Report', 'This would open sharing options.');
            }}
          >
            <Ionicons name="share-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          <Text style={styles.periodLabel}>Reporting Period:</Text>
          <TouchableOpacity 
            style={styles.periodButton}
            onPress={() => {
              Alert.alert('Select Period', 'This would show a period picker.');
            }}
          >
            <Text style={styles.periodText}>{selectedPeriod}</Text>
            <Ionicons name="chevron-down" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Overview Cards */}
          <View style={styles.overviewContainer}>
            <LinearGradient
              colors={[colors.success, '#059669']}
              style={[styles.overviewCard, styles.incomeCard]}
            >
              <Ionicons name="trending-up" size={24} color={colors.surface} />
              <Text style={styles.overviewValue}>{formatCurrency(mockData.income.total)}</Text>
              <Text style={styles.overviewLabel}>Total Income</Text>
            </LinearGradient>

            <LinearGradient
              colors={[colors.danger, '#DC2626']}
              style={[styles.overviewCard, styles.expenseCard]}
            >
              <Ionicons name="trending-down" size={24} color={colors.surface} />
              <Text style={styles.overviewValue}>{formatCurrency(mockData.expenses.total)}</Text>
              <Text style={styles.overviewLabel}>Total Expenses</Text>
            </LinearGradient>

            <LinearGradient
              colors={[colors.primary, colors.primaryLight]}
              style={[styles.overviewCard, styles.netCard]}
            >
              <Ionicons name="calculator" size={24} color={colors.surface} />
              <Text style={styles.overviewValue}>{formatCurrency(netIncome)}</Text>
              <Text style={styles.overviewLabel}>Net Income</Text>
            </LinearGradient>
          </View>

          {/* Tax Summary */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tax Summary</Text>
            <View style={styles.taxSummaryCard}>
              <View style={styles.taxRow}>
                <Text style={styles.taxLabel}>Federal Tax Estimated:</Text>
                <Text style={styles.taxValue}>{formatCurrency(mockData.taxes.federalOwed)}</Text>
              </View>
              <View style={styles.taxRow}>
                <Text style={styles.taxLabel}>State Tax Estimated:</Text>
                <Text style={styles.taxValue}>{formatCurrency(mockData.taxes.stateOwed)}</Text>
              </View>
              <View style={[styles.taxRow, styles.taxRowBorder]}>
                <Text style={styles.taxLabelTotal}>Total Tax Liability:</Text>
                <Text style={styles.taxValueTotal}>
                  {formatCurrency(mockData.taxes.federalOwed + mockData.taxes.stateOwed)}
                </Text>
              </View>
              <View style={styles.taxRow}>
                <Text style={styles.taxLabel}>Effective Tax Rate:</Text>
                <Text style={styles.taxValue}>{taxRate}%</Text>
              </View>
              <View style={styles.taxRow}>
                <Text style={styles.taxLabel}>Amount Set Aside:</Text>
                <Text style={[
                  styles.taxValue,
                  { color: mockData.taxes.totalSetAside >= (mockData.taxes.federalOwed + mockData.taxes.stateOwed) ? colors.success : colors.warning }
                ]}>
                  {formatCurrency(mockData.taxes.totalSetAside)}
                </Text>
              </View>
            </View>
          </View>

          {/* Income Breakdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Income Breakdown</Text>
            <View style={styles.breakdownCard}>
              {mockData.income.categories.map((category, index) => (
                <View key={index} style={styles.breakdownRow}>
                  <View style={styles.breakdownInfo}>
                    <Text style={styles.breakdownName}>{category.name}</Text>
                    <Text style={styles.breakdownAmount}>{formatCurrency(category.amount)}</Text>
                  </View>
                  <View style={styles.percentageContainer}>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill, 
                          { 
                            width: `${category.percentage}%`,
                            backgroundColor: colors.success,
                          }
                        ]} 
                      />
                    </View>
                    <Text style={styles.percentageText}>{category.percentage}%</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Expense Breakdown */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Expense Breakdown</Text>
            <View style={styles.breakdownCard}>
              {mockData.expenses.categories.map((category, index) => (
                <View key={index} style={styles.breakdownRow}>
                  <View style={styles.breakdownInfo}>
                    <Text style={styles.breakdownName}>{category.name}</Text>
                    <Text style={styles.breakdownAmount}>{formatCurrency(category.amount)}</Text>
                  </View>
                  <View style={styles.percentageContainer}>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill, 
                          { 
                            width: `${category.percentage}%`,
                            backgroundColor: colors.danger,
                          }
                        ]} 
                      />
                    </View>
                    <Text style={styles.percentageText}>{category.percentage}%</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Export Options */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Export Options</Text>
            
            <TouchableOpacity 
              style={styles.exportOption}
              onPress={() => handleExport('csv')}
            >
              <View style={styles.exportInfo}>
                <Ionicons name="document-text" size={24} color={colors.primary} />
                <View style={styles.exportDetails}>
                  <Text style={styles.exportTitle}>CSV Spreadsheet</Text>
                  <Text style={styles.exportDescription}>
                    Raw transaction data for Excel or Google Sheets
                  </Text>
                </View>
              </View>
              <Ionicons name="download" size={20} color={colors.textLight} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.exportOption}
              onPress={() => handleExport('pdf')}
            >
              <View style={styles.exportInfo}>
                <Ionicons name="document" size={24} color={colors.primary} />
                <View style={styles.exportDetails}>
                  <Text style={styles.exportTitle}>PDF Tax Packet</Text>
                  <Text style={styles.exportDescription}>
                    Organized summary with receipts and categorized transactions
                  </Text>
                </View>
              </View>
              <Ionicons name="download" size={20} color={colors.textLight} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.exportOption, styles.proOption]}
              onPress={() => navigation.navigate('Subscription')}
            >
              <View style={styles.exportInfo}>
                <Ionicons name="star" size={24} color={colors.warning} />
                <View style={styles.exportDetails}>
                  <Text style={styles.exportTitle}>TurboTax Integration</Text>
                  <Text style={styles.exportDescription}>
                    Direct import to TurboTax (Pro feature)
                  </Text>
                </View>
              </View>
              <View style={styles.proBadge}>
                <Text style={styles.proText}>PRO</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.exportOption, styles.proOption]}
              onPress={() => navigation.navigate('Subscription')}
            >
              <View style={styles.exportInfo}>
                <Ionicons name="cloud-upload" size={24} color={colors.warning} />
                <View style={styles.exportDetails}>
                  <Text style={styles.exportTitle}>Cloud Backup</Text>
                  <Text style={styles.exportDescription}>
                    Automatic backup to Google Drive or Dropbox (Pro feature)
                  </Text>
                </View>
              </View>
              <View style={styles.proBadge}>
                <Text style={styles.proText}>PRO</Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
  },
  shareButton: {
    padding: spacing.sm,
  },
  periodSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  periodLabel: {
    ...typography.body,
    fontWeight: '600',
  },
  periodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  periodText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  overviewContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  overviewCard: {
    flex: 1,
    minWidth: '30%',
    padding: spacing.md,
    borderRadius: 16,
    alignItems: 'center',
  },
  overviewValue: {
    ...typography.h3,
    color: colors.surface,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
    fontSize: 18,
  },
  overviewLabel: {
    ...typography.bodySmall,
    color: colors.surface,
    opacity: 0.9,
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  taxSummaryCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  taxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  taxRowBorder: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    marginVertical: spacing.sm,
  },
  taxLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  taxValue: {
    ...typography.body,
    fontWeight: '600',
  },
  taxLabelTotal: {
    ...typography.body,
    fontWeight: '600',
  },
  taxValueTotal: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.primary,
  },
  breakdownCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  breakdownInfo: {
    flex: 1,
  },
  breakdownName: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  breakdownAmount: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  percentageContainer: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  progressBar: {
    width: 60,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  percentageText: {
    ...typography.bodySmall,
    fontWeight: '600',
  },
  exportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  proOption: {
    borderColor: `${colors.warning}40`,
    backgroundColor: `${colors.warning}05`,
  },
  exportInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  exportDetails: {
    marginLeft: spacing.md,
    flex: 1,
  },
  exportTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  exportDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  proBadge: {
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: spacing.sm,
  },
  proText: {
    ...typography.caption,
    color: colors.surface,
    fontWeight: '600',
  },
});
