import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, globalStyles } from '../../styles/globalStyles';

export default function SetupPreferencesScreen({ navigation, onComplete }) {
  const [autoTaxCalculation, setAutoTaxCalculation] = useState(true);
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sms: false,
  });
  const [autoCategorization, setAutoCategorization] = useState(true);

  const handleNotificationToggle = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleComplete = () => {
    // TODO: Save preferences to app state/storage
    console.log('Saving preferences:', {
      autoTaxCalculation,
      notifications,
      autoCategorization,
    });
    
    onComplete();
  };

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={[globalStyles.container, globalStyles.screenPadding]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Setup Preferences</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '100%' }]} />
          </View>
          <Text style={styles.progressText}>Step 4 of 4</Text>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Almost Done! ⚙️</Text>
          <Text style={styles.subtitle}>
            Let's customize your experience to match how you like to work.
          </Text>

          {/* Tax Calculation */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="calculator" size={24} color={colors.primary} />
              <Text style={styles.sectionTitle}>Tax Calculations</Text>
            </View>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Automatic tax estimates</Text>
                <Text style={styles.preferenceDescription}>
                  Calculate estimated taxes automatically based on your income
                </Text>
              </View>
              <Switch
                value={autoTaxCalculation}
                onValueChange={setAutoTaxCalculation}
                trackColor={{ false: colors.border, true: `${colors.primary}40` }}
                thumbColor={autoTaxCalculation ? colors.primary : colors.textLight}
              />
            </View>
          </View>

          {/* Notifications */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="notifications" size={24} color={colors.primary} />
              <Text style={styles.sectionTitle}>Reminder Preferences</Text>
            </View>
            <Text style={styles.sectionSubtitle}>
              How would you like to receive tax deadline reminders?
            </Text>
            
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Push Notifications</Text>
                <Text style={styles.preferenceDescription}>
                  Get reminders directly on your phone
                </Text>
              </View>
              <Switch
                value={notifications.push}
                onValueChange={() => handleNotificationToggle('push')}
                trackColor={{ false: colors.border, true: `${colors.primary}40` }}
                thumbColor={notifications.push ? colors.primary : colors.textLight}
              />
            </View>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Email Reminders</Text>
                <Text style={styles.preferenceDescription}>
                  Receive detailed email summaries
                </Text>
              </View>
              <Switch
                value={notifications.email}
                onValueChange={() => handleNotificationToggle('email')}
                trackColor={{ false: colors.border, true: `${colors.primary}40` }}
                thumbColor={notifications.email ? colors.primary : colors.textLight}
              />
            </View>

            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>SMS Alerts</Text>
                <Text style={styles.preferenceDescription}>
                  Critical deadline text messages
                </Text>
              </View>
              <Switch
                value={notifications.sms}
                onValueChange={() => handleNotificationToggle('sms')}
                trackColor={{ false: colors.border, true: `${colors.primary}40` }}
                thumbColor={notifications.sms ? colors.primary : colors.textLight}
              />
            </View>
          </View>

          {/* Categorization */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="folder" size={24} color={colors.primary} />
              <Text style={styles.sectionTitle}>Transaction Categorization</Text>
            </View>
            <View style={styles.preferenceItem}>
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Smart auto-categorization</Text>
                <Text style={styles.preferenceDescription}>
                  Let AI automatically categorize your transactions (you can always review and adjust)
                </Text>
              </View>
              <Switch
                value={autoCategorization}
                onValueChange={setAutoCategorization}
                trackColor={{ false: colors.border, true: `${colors.primary}40` }}
                thumbColor={autoCategorization ? colors.primary : colors.textLight}
              />
            </View>
          </View>

          <View style={styles.completionNote}>
            <Text style={styles.completionText}>
              🎉 You're all set! You can always change these preferences later in Settings.
            </Text>
          </View>
        </ScrollView>

        {/* Complete Button */}
        <TouchableOpacity
          style={globalStyles.button}
          onPress={handleComplete}
        >
          <Text style={globalStyles.buttonText}>Complete Setup 🚀</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  backButton: {
    padding: spacing.sm,
    borderRadius: 8,
  },
  headerTitle: {
    ...typography.h3,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  progressContainer: {
    marginBottom: spacing.xl,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressText: {
    ...typography.bodySmall,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    marginLeft: spacing.sm,
  },
  sectionSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  preferenceText: {
    flex: 1,
    marginRight: spacing.md,
  },
  preferenceTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  preferenceDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  completionNote: {
    marginTop: spacing.lg,
    padding: spacing.md,
    backgroundColor: `${colors.success}10`,
    borderRadius: 12,
  },
  completionText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
