import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, globalStyles } from '../styles/globalStyles';

export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sms: false,
  });
  const [autoCategories, setAutoCategories] = useState(true);
  const [biometrics, setBiometrics] = useState(false);

  const handleNotificationToggle = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleAccountAction = (action) => {
    Alert.alert(
      action,
      `This would ${action.toLowerCase()}. For now, this is just a placeholder.`,
      [{ text: 'OK' }]
    );
  };

  const SettingSection = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const SettingRow = ({ icon, title, subtitle, value, onPress, showArrow = true, isSwitch = false, switchValue, onSwitchChange }) => (
    <TouchableOpacity 
      style={styles.settingRow} 
      onPress={onPress}
      disabled={isSwitch}
    >
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>
          <Ionicons name={icon} size={20} color={colors.primary} />
        </View>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.settingRight}>
        {isSwitch ? (
          <Switch
            value={switchValue}
            onValueChange={onSwitchChange}
            trackColor={{ false: colors.border, true: `${colors.primary}40` }}
            thumbColor={switchValue ? colors.primary : colors.textLight}
          />
        ) : (
          <>
            {value && <Text style={styles.settingValue}>{value}</Text>}
            {showArrow && <Ionicons name="chevron-forward" size={16} color={colors.textLight} />}
          </>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <View style={[globalStyles.container, globalStyles.screenPadding]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Profile Section */}
          <SettingSection title="Profile">
            <SettingRow
              icon="person"
              title="Account Information"
              subtitle="Update your profile and tax details"
              onPress={() => handleAccountAction('Edit Profile')}
            />
            <SettingRow
              icon="location"
              title="Tax Jurisdiction"
              value="California, US"
              onPress={() => handleAccountAction('Change Jurisdiction')}
            />
            <SettingRow
              icon="star"
              title="Upgrade to Pro"
              subtitle="Unlock all features and unlimited exports"
              onPress={() => navigation.navigate('Subscription')}
            />
          </SettingSection>

          {/* Connected Accounts */}
          <SettingSection title="Connected Accounts">
            <SettingRow
              icon="link"
              title="Manage Connections"
              subtitle="Add, remove, or reconnect your accounts"
              onPress={() => handleAccountAction('Manage Connections')}
            />
            <SettingRow
              icon="refresh"
              title="Sync Data"
              subtitle="Last synced: 2 hours ago"
              onPress={() => handleAccountAction('Sync Data')}
            />
          </SettingSection>

          {/* Notifications */}
          <SettingSection title="Notifications">
            <SettingRow
              icon="notifications"
              title="Push Notifications"
              subtitle="Get reminders and alerts on your device"
              isSwitch={true}
              switchValue={notifications.push}
              onSwitchChange={() => handleNotificationToggle('push')}
            />
            <SettingRow
              icon="mail"
              title="Email Notifications"
              subtitle="Receive detailed summaries via email"
              isSwitch={true}
              switchValue={notifications.email}
              onSwitchChange={() => handleNotificationToggle('email')}
            />
            <SettingRow
              icon="chatbubble"
              title="SMS Alerts"
              subtitle="Critical deadline text messages"
              isSwitch={true}
              switchValue={notifications.sms}
              onSwitchChange={() => handleNotificationToggle('sms')}
            />
          </SettingSection>

          {/* Preferences */}
          <SettingSection title="Preferences">
            <SettingRow
              icon="folder"
              title="Auto-categorization"
              subtitle="Let AI categorize your transactions"
              isSwitch={true}
              switchValue={autoCategories}
              onSwitchChange={setAutoCategories}
            />
            <SettingRow
              icon="shield-checkmark"
              title="Biometric Authentication"
              subtitle="Use Face ID or Touch ID to secure the app"
              isSwitch={true}
              switchValue={biometrics}
              onSwitchChange={setBiometrics}
            />
            <SettingRow
              icon="moon"
              title="Dark Mode"
              subtitle="Coming soon"
              value="Light"
              onPress={() => Alert.alert('Coming Soon', 'Dark mode will be available in a future update.')}
            />
          </SettingSection>

          {/* Data & Privacy */}
          <SettingSection title="Data & Privacy">
            <SettingRow
              icon="download"
              title="Export Data"
              subtitle="Download all your transaction data"
              onPress={() => navigation.navigate('Reports')}
            />
            <SettingRow
              icon="cloud-upload"
              title="Backup & Sync"
              subtitle="Automatic cloud backup settings"
              onPress={() => handleAccountAction('Backup Settings')}
            />
            <SettingRow
              icon="shield"
              title="Privacy Policy"
              onPress={() => handleAccountAction('View Privacy Policy')}
            />
            <SettingRow
              icon="document-text"
              title="Terms of Service"
              onPress={() => handleAccountAction('View Terms of Service')}
            />
          </SettingSection>

          {/* Support */}
          <SettingSection title="Support">
            <SettingRow
              icon="help-circle"
              title="Help Center"
              subtitle="FAQs and troubleshooting guides"
              onPress={() => handleAccountAction('Open Help Center')}
            />
            <SettingRow
              icon="mail"
              title="Contact Support"
              subtitle="Get help from our team"
              onPress={() => handleAccountAction('Contact Support')}
            />
            <SettingRow
              icon="chatbubble-ellipses"
              title="Send Feedback"
              subtitle="Help us improve Figur"
              onPress={() => handleAccountAction('Send Feedback')}
            />
            <SettingRow
              icon="star"
              title="Rate the App"
              subtitle="Share your experience"
              onPress={() => handleAccountAction('Rate App')}
            />
          </SettingSection>

          {/* About */}
          <SettingSection title="About">
            <SettingRow
              icon="information-circle"
              title="App Version"
              value="1.0.0"
              showArrow={false}
              onPress={() => {}}
            />
            <SettingRow
              icon="code"
              title="Open Source Licenses"
              onPress={() => handleAccountAction('View Licenses')}
            />
          </SettingSection>

          {/* Account Actions */}
          <View style={styles.dangerSection}>
            <TouchableOpacity 
              style={styles.dangerButton}
              onPress={() => {
                Alert.alert(
                  'Sign Out',
                  'Are you sure you want to sign out?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Sign Out', style: 'destructive', onPress: () => console.log('Signing out...') },
                  ]
                );
              }}
            >
              <Ionicons name="log-out" size={20} color={colors.danger} />
              <Text style={styles.dangerButtonText}>Sign Out</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.dangerButton}
              onPress={() => {
                Alert.alert(
                  'Delete Account',
                  'This action cannot be undone. All your data will be permanently deleted.',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Delete', style: 'destructive', onPress: () => console.log('Deleting account...') },
                  ]
                );
              }}
            >
              <Ionicons name="trash" size={20} color={colors.danger} />
              <Text style={styles.dangerButtonText}>Delete Account</Text>
            </TouchableOpacity>
          </View>

          {/* Bottom spacing */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  settingRow: {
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
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.primary}10`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  settingSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  settingValue: {
    ...typography.body,
    color: colors.textSecondary,
  },
  dangerSection: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${colors.danger}10`,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: `${colors.danger}30`,
  },
  dangerButtonText: {
    ...typography.body,
    color: colors.danger,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  bottomSpacing: {
    height: spacing.xl,
  },
});
