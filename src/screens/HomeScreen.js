import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  RefreshControl,
  Modal,
  Alert,
  Animated,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, globalStyles } from '../styles/globalStyles';

// Mock data - in a real app, this would come from your state management/API
const mockData = {
  monthlyIncome: 4250,
  estimatedTax: 1105,
  expensesLogged: 850,
  nextDeadline: {
    type: 'Quarterly Estimated Taxes',
    date: 'January 15, 2025',
    daysLeft: 12,
  },
  recentTransaction: {
    amount: 2000,
    from: 'Nike Inc.',
    type: 'brand_deal',
    suggestedSetAside: 540,
  },
  alerts: [
    {
      id: 1,
      type: 'reminder',
      title: 'Quarterly taxes due soon',
      message: 'Don\'t forget to pay your Q4 estimated taxes',
      action: 'View Calendar',
    },
    {
      id: 2,
      type: 'celebration',
      title: 'Great month! 🎉',
      message: 'You earned $4,250 this month - up 15% from last month',
      action: 'View Reports',
    },
  ],
};

export default function HomeScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [showTaxInfoModal, setShowTaxInfoModal] = useState(false);
  const slideAnim = useRef(new Animated.Value(1)).current; // Start at 1 (off-screen)
  const fadeAnim = useRef(new Animated.Value(0)).current; // Start transparent

  // Handle modal animation
  useEffect(() => {
    if (showTaxInfoModal) {
      // Animate both slide and fade in parallel
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Reset values when modal closes
      slideAnim.setValue(1);
      fadeAnim.setValue(0);
    }
  }, [showTaxInfoModal]);

  const closeModal = () => {
    // Animate both slide and fade out parallel
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 300,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowTaxInfoModal(false);
    });
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // TODO: Refresh data
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView
        style={[globalStyles.container, globalStyles.screenPadding]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning! ☀️</Text>
            <Text style={styles.subtitle}>Here's your financial snapshot</Text>
          </View>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => {
              // TODO: Navigate to notifications
            }}
          >
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Snapshot Cards */}
        <View style={styles.snapshotContainer}>
          <View style={styles.snapshotRow}>
            <View style={[styles.snapshotCard, styles.incomeCard]}>
              <LinearGradient
                colors={[colors.success, '#059669']}
                style={styles.gradientCard}
              >
                <Ionicons name="trending-up" size={24} color={colors.surface} />
                <Text style={styles.snapshotValue}>
                  {formatCurrency(mockData.monthlyIncome)}
                </Text>
                <Text style={styles.snapshotLabel}>This Month</Text>
              </LinearGradient>
            </View>

            <View style={[styles.snapshotCard, styles.taxCard]}>
              <LinearGradient
                colors={[colors.warning, '#D97706']}
                style={styles.gradientCard}
              >
                <Ionicons name="shield-checkmark" size={24} color={colors.surface} />
                <Text style={styles.snapshotValue}>
                  {formatCurrency(mockData.estimatedTax)}
                </Text>
                <Text style={styles.snapshotLabel}>Tax Set-Aside</Text>
              </LinearGradient>
            </View>
          </View>

          <View style={styles.snapshotRow}>
            <View style={[styles.snapshotCard, styles.expenseCard]}>
              <LinearGradient
                colors={[colors.primary, colors.primaryLight]}
                style={styles.gradientCard}
              >
                <Ionicons name="receipt" size={24} color={colors.surface} />
                <Text style={styles.snapshotValue}>
                  {formatCurrency(mockData.expensesLogged)}
                </Text>
                <Text style={styles.snapshotLabel}>Expenses</Text>
              </LinearGradient>
            </View>

            <View style={[styles.snapshotCard, styles.deadlineCard]}>
              <View style={styles.deadlineContent}>
                <Ionicons name="calendar" size={24} color={colors.danger} />
                <Text style={styles.deadlineValue}>
                  {mockData.nextDeadline.daysLeft} days
                </Text>
                <Text style={styles.deadlineLabel}>Next Deadline</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Recommendations Section */}
        {mockData.recentTransaction && (
          <View style={styles.recommendationsSection}>
            <Text style={styles.sectionTitle}>Recommendations</Text>
            <View style={styles.transactionAlert}>
              <View style={styles.alertHeader}>
                <View style={styles.alertTitleContainer}>
                  <Ionicons name="cash" size={24} color={colors.success} />
                  <Text style={styles.alertTitle}>Recent Payment 🎉</Text>
                </View>
                <TouchableOpacity 
                  style={styles.infoButton}
                  onPress={() => setShowTaxInfoModal(true)}
                >
                  <Ionicons name="information-circle-outline" size={20} color={colors.primary} />
                </TouchableOpacity>
              </View>
            <Text style={styles.alertMessage}>
              You received {formatCurrency(mockData.recentTransaction.amount)} from {mockData.recentTransaction.from}
            </Text>
            <TouchableOpacity 
              style={styles.alertAction}
              onPress={() => {
                // TODO: Navigate to set aside flow
              }}
            >
              <Text style={styles.alertActionText}>
                Set aside {formatCurrency(mockData.recentTransaction.suggestedSetAside)} for taxes →
              </Text>
            </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Alerts & Nudges */}
        <View style={styles.alertsSection}>
          <Text style={styles.sectionTitle}>Alerts & Reminders</Text>
          {mockData.alerts.map((alert) => (
            <TouchableOpacity key={alert.id} style={styles.alertCard}>
              <View style={styles.alertContent}>
                <Ionicons 
                  name={alert.type === 'reminder' ? 'alarm' : 'star'} 
                  size={20} 
                  color={alert.type === 'reminder' ? colors.warning : colors.success} 
                />
                <View style={styles.alertText}>
                  <Text style={styles.alertCardTitle}>{alert.title}</Text>
                  <Text style={styles.alertCardMessage}>{alert.message}</Text>
                </View>
              </View>
              <Text style={styles.alertCardAction}>{alert.action}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('Transactions')}
            >
              <Ionicons name="add-circle" size={24} color={colors.primary} />
              <Text style={styles.quickActionText}>Add Expense</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('Reports')}
            >
              <Ionicons name="download" size={24} color={colors.primary} />
              <Text style={styles.quickActionText}>Export Data</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('Calendar')}
            >
              <Ionicons name="calendar" size={24} color={colors.primary} />
              <Text style={styles.quickActionText}>Tax Calendar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('Subscription')}
            >
              <Ionicons name="star" size={24} color={colors.primary} />
              <Text style={styles.quickActionText}>Upgrade Pro</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Tax Information Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showTaxInfoModal}
        onRequestClose={closeModal}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1}
          onPress={closeModal}
        >
          <Animated.View 
            style={[
              styles.modalContent,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: slideAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, 300],
                    }),
                  },
                ],
              },
            ]}
          >
            <TouchableOpacity activeOpacity={1} onPress={() => {}}>
              {/* Prevent modal close when tapping content */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Why set aside {formatCurrency(mockData.recentTransaction?.suggestedSetAside || 0)} from {mockData.recentTransaction?.from || 'this'} payment? 💡
              </Text>
            </View>
            
            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <View style={styles.explanationSection}>
                <Text style={styles.explanationTitle}>Tax Withholding for Freelancers</Text>
                <Text style={styles.explanationText}>
                  Unlike traditional employees, freelancers and creators don't have taxes automatically 
                  withheld from their payments. You're responsible for setting aside money throughout 
                  the year to pay taxes.
                </Text>
              </View>

              <View style={styles.explanationSection}>
                <Text style={styles.explanationTitle}>How We Calculate Your Set-Aside</Text>
                <Text style={styles.explanationText}>
                  Our recommendation is based on:
                </Text>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bulletText}>• Your tax bracket (federal + state)</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bulletText}>• Self-employment tax (15.3%)</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bulletText}>• Your year-to-date income</Text>
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bulletText}>• Estimated deductions</Text>
                </View>
              </View>

              <View style={styles.explanationSection}>
                <Text style={styles.explanationTitle}>For This Payment</Text>
                <Text style={styles.explanationText}>
                  From your {formatCurrency(mockData.recentTransaction.amount)} payment from {mockData.recentTransaction.from}, 
                  we recommend setting aside {formatCurrency(mockData.recentTransaction.suggestedSetAside)} (~27%). 
                  This covers estimated federal taxes, state taxes, and self-employment tax.
                </Text>
              </View>

              <View style={styles.warningBox}>
                <Ionicons name="warning" size={20} color={colors.warning} />
                <Text style={styles.warningText}>
                  Remember: Not setting aside taxes can lead to a large bill (and penalties) come tax season!
                </Text>
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={closeModal}
            >
              <Text style={styles.modalButtonText}>Got it! 👍</Text>
            </TouchableOpacity>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  greeting: {
    ...typography.h2,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  notificationButton: {
    position: 'relative',
    padding: spacing.sm,
  },
  notificationBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
  snapshotContainer: {
    marginBottom: spacing.xl,
  },
  snapshotRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  snapshotCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradientCard: {
    padding: spacing.md,
    alignItems: 'center',
    minHeight: 100,
    justifyContent: 'center',
  },
  deadlineContent: {
    padding: spacing.md,
    alignItems: 'center',
    minHeight: 100,
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.danger,
    borderRadius: 16,
  },
  snapshotValue: {
    ...typography.h3,
    color: colors.surface,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  snapshotLabel: {
    ...typography.bodySmall,
    color: colors.surface,
    opacity: 0.9,
  },
  deadlineValue: {
    ...typography.h3,
    color: colors.danger,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  deadlineLabel: {
    ...typography.bodySmall,
    color: colors.danger,
  },
  recommendationsSection: {
    marginBottom: spacing.xl,
  },
  transactionAlert: {
    backgroundColor: `${colors.success}10`,
    borderWidth: 1,
    borderColor: `${colors.success}30`,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  alertTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoButton: {
    padding: spacing.xs,
    borderRadius: 12,
    backgroundColor: `${colors.primary}10`,
  },
  alertTitle: {
    ...typography.body,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  alertMessage: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  alertAction: {
    backgroundColor: colors.success,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  alertActionText: {
    ...typography.bodySmall,
    color: colors.surface,
    fontWeight: '600',
  },
  alertsSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  alertCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  alertText: {
    marginLeft: spacing.sm,
    flex: 1,
  },
  alertCardTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  alertCardMessage: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  alertCardAction: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: '600',
  },
  quickActionsSection: {
    marginBottom: spacing.xl,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  quickAction: {
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    minWidth: '45%',
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickActionText: {
    ...typography.bodySmall,
    color: colors.text,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: spacing.xl,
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
    padding: spacing.lg,
    maxHeight: '80%',
    minHeight: '60%',
  },
  modalHeader: {
    marginBottom: spacing.lg,
  },
  modalTitle: {
    ...typography.h3,
    lineHeight: 28,
  },
  modalBody: {
    maxHeight: 400,
    marginBottom: spacing.lg,
  },
  explanationSection: {
    marginBottom: spacing.lg,
  },
  explanationTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  explanationText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  bulletPoint: {
    marginBottom: spacing.xs,
    marginLeft: spacing.sm,
  },
  bulletText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: `${colors.warning}10`,
    borderWidth: 1,
    borderColor: `${colors.warning}30`,
    borderRadius: 12,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  warningText: {
    ...typography.body,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
    flex: 1,
    lineHeight: 20,
  },
  modalButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
});
