import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, globalStyles } from '../styles/globalStyles';

// Mock transaction data
const mockTransactions = [
  {
    id: 1,
    amount: 2500,
    description: 'Payment from Nike Inc.',
    source: 'Stripe',
    category: 'Brand Deal',
    date: '2025-01-08',
    type: 'income',
    needsReview: false,
  },
  {
    id: 2,
    amount: -150,
    description: 'Adobe Creative Suite',
    source: 'Bank Account',
    category: 'Software',
    date: '2025-01-07',
    type: 'expense',
    needsReview: false,
  },
  {
    id: 3,
    amount: 1200,
    description: 'Consulting Services - TechCorp',
    source: 'PayPal',
    category: null,
    date: '2025-01-06',
    type: 'income',
    needsReview: true,
  },
  {
    id: 4,
    amount: -85,
    description: 'Coffee Meeting - Starbucks',
    source: 'Bank Account',
    category: null,
    date: '2025-01-05',
    type: 'expense',
    needsReview: true,
  },
  {
    id: 5,
    amount: 800,
    description: 'YouTube Ad Revenue',
    source: 'YouTube',
    category: 'Ad Revenue',
    date: '2025-01-04',
    type: 'income',
    needsReview: false,
  },
];

const INCOME_CATEGORIES = [
  'Brand Deal', 'Consulting', 'Ad Revenue', 'Affiliate', 'Course Sales', 'Other Income'
];

const EXPENSE_CATEGORIES = [
  'Software', 'Equipment', 'Travel', 'Meals', 'Office', 'Marketing', 'Education', 'Other Expense'
];

export default function TransactionsScreen({ navigation }) {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [tagModalVisible, setTagModalVisible] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Math.abs(amount));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const filteredTransactions = transactions.filter(transaction => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'income') return transaction.type === 'income';
    if (selectedFilter === 'expense') return transaction.type === 'expense';
    if (selectedFilter === 'review') return transaction.needsReview;
    return true;
  });

  const handleCategorizeTransaction = (transactionId, category) => {
    setTransactions(prev => 
      prev.map(t => 
        t.id === transactionId 
          ? { ...t, category, needsReview: false }
          : t
      )
    );
    setTagModalVisible(false);
    setSelectedTransaction(null);
  };

  const openTagModal = (transaction) => {
    setSelectedTransaction(transaction);
    setTagModalVisible(true);
  };

  const needsReviewCount = transactions.filter(t => t.needsReview).length;

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={[globalStyles.container, globalStyles.screenPadding]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Transactions</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => {
              Alert.alert('Add Transaction', 'This would open a form to manually add a transaction.');
            }}
          >
            <Ionicons name="add" size={24} color={colors.surface} />
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {formatCurrency(transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0))}
            </Text>
            <Text style={styles.statLabel}>Total Income</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {formatCurrency(Math.abs(transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)))}
            </Text>
            <Text style={styles.statLabel}>Total Expenses</Text>
          </View>
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.filtersScrollContent}
          >
          {[
            { key: 'all', label: 'All' },
            { key: 'income', label: 'Income' },
            { key: 'expense', label: 'Expenses' },
            { key: 'review', label: `Needs Review (${needsReviewCount})` },
          ].map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterButton,
                selectedFilter === filter.key && styles.activeFilterButton
              ]}
              onPress={() => setSelectedFilter(filter.key)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter.key && styles.activeFilterText
              ]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
          </ScrollView>
        </View>

        {/* Transactions List */}
        <ScrollView style={styles.transactionsList} showsVerticalScrollIndicator={false}>
          {filteredTransactions.map((transaction) => (
            <TouchableOpacity
              key={transaction.id}
              style={[
                styles.transactionItem,
                transaction.needsReview && styles.needsReviewItem
              ]}
              onPress={() => {
                if (transaction.needsReview) {
                  openTagModal(transaction);
                }
              }}
            >
              <View style={styles.transactionIcon}>
                <Ionicons 
                  name={transaction.type === 'income' ? 'trending-up' : 'trending-down'} 
                  size={20} 
                  color={transaction.type === 'income' ? colors.success : colors.danger} 
                />
              </View>
              
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionDescription}>{transaction.description}</Text>
                <View style={styles.transactionMeta}>
                  <Text style={styles.transactionSource}>{transaction.source}</Text>
                  <Text style={styles.transactionDate}>{formatDate(transaction.date)}</Text>
                </View>
                {transaction.category && (
                  <View style={styles.categoryTag}>
                    <Text style={styles.categoryText}>{transaction.category}</Text>
                  </View>
                )}
                {transaction.needsReview && (
                  <View style={styles.reviewBadge}>
                    <Text style={styles.reviewText}>Needs Review → Tap to categorize</Text>
                  </View>
                )}
              </View>
              
              <View style={styles.transactionAmount}>
                <Text style={[
                  styles.amountText,
                  { color: transaction.type === 'income' ? colors.success : colors.danger }
                ]}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Categorization Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={tagModalVisible}
          onRequestClose={() => setTagModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Categorize Transaction</Text>
                <TouchableOpacity onPress={() => setTagModalVisible(false)}>
                  <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
              </View>
              
              {selectedTransaction && (
                <View style={styles.modalTransaction}>
                  <Text style={styles.modalTransactionText}>
                    {selectedTransaction.description}
                  </Text>
                  <Text style={styles.modalTransactionAmount}>
                    {selectedTransaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(selectedTransaction.amount)}
                  </Text>
                </View>
              )}

              <Text style={styles.modalSectionTitle}>
                {selectedTransaction?.type === 'income' ? 'Income' : 'Expense'} Categories:
              </Text>
              
              <ScrollView style={styles.categoriesList}>
                {(selectedTransaction?.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={styles.categoryOption}
                    onPress={() => handleCategorizeTransaction(selectedTransaction.id, category)}
                  >
                    <Text style={styles.categoryOptionText}>{category}</Text>
                    <Ionicons name="chevron-forward" size={20} color={colors.textLight} />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>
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
  addButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statValue: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  filtersContainer: {
    marginBottom: spacing.lg,
    height: 40,
  },
  filtersScrollContent: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  filterButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeFilterButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...typography.bodySmall,
    color: colors.text,
  },
  activeFilterText: {
    color: colors.surface,
    fontWeight: '600',
  },
  transactionsList: {
    flex: 1,
    marginTop: 0,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  needsReviewItem: {
    borderColor: colors.warning,
    backgroundColor: `${colors.warning}10`,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  transactionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  transactionSource: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  transactionDate: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  categoryTag: {
    backgroundColor: `${colors.primary}20`,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  categoryText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  reviewBadge: {
    backgroundColor: `${colors.warning}20`,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  reviewText: {
    ...typography.caption,
    color: colors.warning,
    fontWeight: '600',
  },
  transactionAmount: {
    marginLeft: spacing.md,
  },
  amountText: {
    ...typography.body,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.md,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    ...typography.h3,
  },
  modalTransaction: {
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.lg,
  },
  modalTransactionText: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  modalTransactionAmount: {
    ...typography.h3,
    color: colors.primary,
  },
  modalSectionTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  categoriesList: {
    flex: 1,
    marginBottom: spacing.lg,
  },
  categoryOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoryOptionText: {
    ...typography.body,
  },
});
