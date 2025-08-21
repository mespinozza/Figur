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

const FREE_FEATURES = [
  'Connect up to 2 accounts',
  'Basic income/expense tracking',
  'General tax calendar',
  'Limited exports (2 per month)',
  'Email support',
];

const PRO_FEATURES = [
  'Unlimited account connections',
  'Smart auto-categorization',
  'Personalized tax estimates',
  'Push/email/SMS reminders',
  'Unlimited exports',
  'TurboTax integration',
  'Cloud backup',
  'Priority support',
  'Advanced reporting',
  'Quarterly tax planning',
];

export default function SubscriptionScreen({ navigation }) {
  const [selectedPlan, setSelectedPlan] = useState('yearly');

  const handleUpgrade = () => {
    Alert.alert(
      'Upgrade to Pro',
      `This would initiate the ${selectedPlan} subscription process. For now, this is just a placeholder.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => console.log(`Upgrading to ${selectedPlan} plan`) },
      ]
    );
  };

  const handleRestorePurchases = () => {
    Alert.alert(
      'Restore Purchases',
      'This would restore any previous purchases. For now, this is just a placeholder.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView style={[globalStyles.container, globalStyles.screenPadding]} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        <LinearGradient
          colors={[colors.primary, colors.primaryLight]}
          style={styles.heroSection}
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>Upgrade to Figur Pro</Text>
            <Text style={styles.heroSubtitle}>
              Save time & stress with smart automation and personalized tax guidance
            </Text>
            <View style={styles.heroStats}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>10x</Text>
                <Text style={styles.statLabel}>Faster</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>95%</Text>
                <Text style={styles.statLabel}>Accurate</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>$3K+</Text>
                <Text style={styles.statLabel}>Avg. Saved</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Plan Selection */}
        <View style={styles.planSection}>
          <Text style={styles.sectionTitle}>Choose Your Plan</Text>
          
          <View style={styles.planOptions}>
            <TouchableOpacity
              style={[
                styles.planOption,
                selectedPlan === 'monthly' && styles.selectedPlan
              ]}
              onPress={() => setSelectedPlan('monthly')}
            >
              <View style={styles.planHeader}>
                <Text style={styles.planName}>Monthly</Text>
                {selectedPlan === 'monthly' && (
                  <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
                )}
              </View>
              <Text style={styles.planPrice}>$9.99/month</Text>
              <Text style={styles.planDescription}>Perfect for trying out Pro features</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.planOption,
                styles.recommendedPlan,
                selectedPlan === 'yearly' && styles.selectedPlan
              ]}
              onPress={() => setSelectedPlan('yearly')}
            >
              <View style={styles.recommendedBadge}>
                <Text style={styles.recommendedText}>MOST POPULAR</Text>
              </View>
              <View style={styles.planHeader}>
                <Text style={styles.planName}>Yearly</Text>
                {selectedPlan === 'yearly' && (
                  <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
                )}
              </View>
              <View style={styles.priceContainer}>
                <Text style={styles.planPrice}>$99.99/year</Text>
                <Text style={styles.savingsText}>Save $20</Text>
              </View>
              <Text style={styles.planDescription}>Best value - 2 months free!</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Feature Comparison */}
        <View style={styles.comparisonSection}>
          <Text style={styles.sectionTitle}>What's Included</Text>
          
          <View style={styles.comparisonTable}>
            <View style={styles.comparisonHeader}>
              <Text style={styles.comparisonTitle}>Features</Text>
              <Text style={styles.planColumnHeader}>Free</Text>
              <Text style={styles.planColumnHeader}>Pro</Text>
            </View>

            {/* Account Connections */}
            <View style={styles.comparisonRow}>
              <Text style={styles.featureName}>Account Connections</Text>
              <Text style={styles.freeValue}>2</Text>
              <Ionicons name="infinite" size={16} color={colors.success} />
            </View>

            {/* Auto-categorization */}
            <View style={styles.comparisonRow}>
              <Text style={styles.featureName}>Auto-categorization</Text>
              <Ionicons name="close" size={16} color={colors.danger} />
              <Ionicons name="checkmark" size={16} color={colors.success} />
            </View>

            {/* Tax Estimates */}
            <View style={styles.comparisonRow}>
              <Text style={styles.featureName}>Personalized Tax Estimates</Text>
              <Ionicons name="close" size={16} color={colors.danger} />
              <Ionicons name="checkmark" size={16} color={colors.success} />
            </View>

            {/* Exports */}
            <View style={styles.comparisonRow}>
              <Text style={styles.featureName}>Monthly Exports</Text>
              <Text style={styles.freeValue}>2</Text>
              <Ionicons name="infinite" size={16} color={colors.success} />
            </View>

            {/* TurboTax */}
            <View style={styles.comparisonRow}>
              <Text style={styles.featureName}>TurboTax Integration</Text>
              <Ionicons name="close" size={16} color={colors.danger} />
              <Ionicons name="checkmark" size={16} color={colors.success} />
            </View>

            {/* Support */}
            <View style={styles.comparisonRow}>
              <Text style={styles.featureName}>Support</Text>
              <Text style={styles.freeValue}>Email</Text>
              <Text style={styles.proValue}>Priority</Text>
            </View>
          </View>
        </View>

        {/* Testimonials */}
        <View style={styles.testimonialsSection}>
          <Text style={styles.sectionTitle}>What Creators Say</Text>
          
          <View style={styles.testimonialCard}>
            <Text style={styles.testimonialText}>
              "Figur saved me 15+ hours during tax season. The auto-categorization is a game changer!"
            </Text>
            <Text style={styles.testimonialAuthor}>- Sarah K., YouTuber</Text>
          </View>

          <View style={styles.testimonialCard}>
            <Text style={styles.testimonialText}>
              "Finally, a tax app that understands freelancers. The quarterly reminders are perfect."
            </Text>
            <Text style={styles.testimonialAuthor}>- Mike R., Designer</Text>
          </View>
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <TouchableOpacity
            style={styles.upgradeButton}
            onPress={handleUpgrade}
          >
            <Text style={styles.upgradeButtonText}>
              Start Free Trial - {selectedPlan === 'monthly' ? '$9.99/mo' : '$99.99/yr'}
            </Text>
          </TouchableOpacity>
          
          <Text style={styles.trialText}>
            7-day free trial • Cancel anytime • No commitments
          </Text>

          <TouchableOpacity
            style={styles.restoreButton}
            onPress={handleRestorePurchases}
          >
            <Text style={styles.restoreButtonText}>Restore Purchases</Text>
          </TouchableOpacity>
        </View>

        {/* Legal */}
        <View style={styles.legalSection}>
          <Text style={styles.legalText}>
            Subscription automatically renews unless cancelled 24 hours before the end of the current period.
          </Text>
          <View style={styles.legalLinks}>
            <TouchableOpacity onPress={() => Alert.alert('Terms of Service', 'This would open the Terms of Service.')}>
              <Text style={styles.legalLink}>Terms of Service</Text>
            </TouchableOpacity>
            <Text style={styles.legalSeparator}>•</Text>
            <TouchableOpacity onPress={() => Alert.alert('Privacy Policy', 'This would open the Privacy Policy.')}>
              <Text style={styles.legalLink}>Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-end',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  closeButton: {
    padding: spacing.sm,
  },
  heroSection: {
    borderRadius: 20,
    padding: spacing.xl,
    marginBottom: spacing.xl,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    ...typography.h1,
    color: colors.surface,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  heroSubtitle: {
    ...typography.body,
    color: colors.surface,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    ...typography.h2,
    color: colors.surface,
    fontWeight: 'bold',
  },
  statLabel: {
    ...typography.bodySmall,
    color: colors.surface,
    opacity: 0.8,
  },
  planSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  planOptions: {
    gap: spacing.md,
  },
  planOption: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.border,
    position: 'relative',
  },
  recommendedPlan: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}05`,
  },
  selectedPlan: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}10`,
  },
  recommendedBadge: {
    position: 'absolute',
    top: -8,
    left: '50%',
    transform: [{ translateX: -50 }],
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  recommendedText: {
    ...typography.caption,
    color: colors.surface,
    fontWeight: '600',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  planName: {
    ...typography.h3,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  planPrice: {
    ...typography.h2,
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  savingsText: {
    ...typography.bodySmall,
    color: colors.success,
    fontWeight: '600',
    backgroundColor: `${colors.success}20`,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },
  planDescription: {
    ...typography.body,
    color: colors.textSecondary,
  },
  comparisonSection: {
    marginBottom: spacing.xl,
  },
  comparisonTable: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  comparisonHeader: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  comparisonTitle: {
    ...typography.body,
    fontWeight: '600',
    flex: 2,
  },
  planColumnHeader: {
    ...typography.body,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  comparisonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  featureName: {
    ...typography.body,
    flex: 2,
  },
  freeValue: {
    ...typography.body,
    flex: 1,
    textAlign: 'center',
    color: colors.textSecondary,
  },
  proValue: {
    ...typography.body,
    flex: 1,
    textAlign: 'center',
    color: colors.success,
    fontWeight: '600',
  },
  testimonialsSection: {
    marginBottom: spacing.xl,
  },
  testimonialCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 12,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  testimonialText: {
    ...typography.body,
    fontStyle: 'italic',
    marginBottom: spacing.sm,
    lineHeight: 22,
  },
  testimonialAuthor: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'right',
  },
  ctaSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  upgradeButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  upgradeButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
  trialText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  restoreButton: {
    paddingVertical: spacing.sm,
  },
  restoreButtonText: {
    ...typography.body,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  legalSection: {
    marginBottom: spacing.xl,
  },
  legalText: {
    ...typography.caption,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: spacing.md,
  },
  legalLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  legalLink: {
    ...typography.caption,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  legalSeparator: {
    ...typography.caption,
    color: colors.textLight,
  },
  bottomSpacing: {
    height: spacing.xl,
  },
});
