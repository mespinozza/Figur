import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, globalStyles } from '../../styles/globalStyles';

const ACCOUNT_SOURCES = [
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Connect your Stripe account for payment tracking',
    icon: 'card',
    color: '#635BFF',
    popular: true,
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'Link PayPal for payment and invoice tracking',
    icon: 'logo-paypal',
    color: '#00457C',
    popular: true,
  },
  {
    id: 'plaid',
    name: 'Bank Account (Plaid)',
    description: 'Securely connect your bank accounts',
    icon: 'business',
    color: '#00D924',
    popular: true,
  },
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'Track e-commerce sales and expenses',
    icon: 'storefront',
    color: '#96BF48',
  },
  {
    id: 'etsy',
    name: 'Etsy',
    description: 'Monitor your Etsy shop earnings',
    icon: 'rose',
    color: '#F56040',
  },
  {
    id: 'patreon',
    name: 'Patreon',
    description: 'Track subscription and patron income',
    icon: 'heart',
    color: '#FF424D',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    description: 'YouTube ad revenue and channel earnings',
    icon: 'logo-youtube',
    color: '#FF0000',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    description: 'Creator fund and brand partnership earnings',
    icon: 'musical-notes',
    color: '#000000',
  },
];

export default function ConnectAccountsScreen({ navigation }) {
  const [connectedAccounts, setConnectedAccounts] = useState([]);
  
  // Animation refs for popular badges
  const shineAnimations = useRef(
    ACCOUNT_SOURCES.filter(account => account.popular)
      .map(() => new Animated.Value(0))
  ).current;

  // Start cascading shine animation on mount
  useEffect(() => {
    const startShineAnimation = () => {
      const popularAccounts = ACCOUNT_SOURCES.filter(account => account.popular);
      
      // Create staggered animations for each popular badge
      const animations = shineAnimations.map((animValue, index) => {
        return Animated.sequence([
          Animated.delay(index * 300), // 300ms delay between each badge
          Animated.timing(animValue, {
            toValue: 1,
            duration: 800,
            useNativeDriver: false,
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 100,
            useNativeDriver: false,
          }),
        ]);
      });

      Animated.parallel(animations).start();
    };

    // Start animation after a short delay when component mounts
    const timer = setTimeout(startShineAnimation, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleConnectAccount = (accountId) => {
    // TODO: Implement actual connection logic
    Alert.alert(
      'Connect Account',
      `This would connect your ${ACCOUNT_SOURCES.find(a => a.id === accountId)?.name} account. For now, this is just a placeholder.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Connect',
          onPress: () => {
            setConnectedAccounts([...connectedAccounts, accountId]);
          },
        },
      ]
    );
  };

  const handleDisconnectAccount = (accountId) => {
    setConnectedAccounts(connectedAccounts.filter(id => id !== accountId));
  };

  const handleContinue = () => {
    if (connectedAccounts.length === 0) {
      Alert.alert(
        'Connect at least one account',
        'To get the most out of Figur, we recommend connecting at least one income source.',
        [
          {
            text: 'Skip for now',
            onPress: () => navigation.navigate('SetupPreferences'),
          },
          {
            text: 'Connect Account',
            style: 'default',
          },
        ]
      );
      return;
    }
    
    navigation.navigate('SetupPreferences');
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
          <Text style={styles.headerTitle}>Connect Accounts</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '50%' }]} />
          </View>
          <Text style={styles.progressText}>Step 2 of 4</Text>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Connect Your Income Sources 💰</Text>
          <Text style={styles.subtitle}>
            Link your accounts to automatically track income and expenses. All connections are secure and encrypted.
          </Text>

          <View style={styles.accountsContainer}>
            {ACCOUNT_SOURCES.map((account, accountIndex) => {
              const isConnected = connectedAccounts.includes(account.id);
              const popularIndex = ACCOUNT_SOURCES.filter((acc, idx) => acc.popular && idx < accountIndex).length;
              const shineAnim = account.popular ? shineAnimations[popularIndex] : null;
              
              return (
                <View key={account.id} style={styles.accountWrapper}>
                  {account.popular && (
                    <View style={styles.popularBadge}>
                      <Text style={styles.popularText}>Popular</Text>
                      {shineAnim && (
                        <Animated.View
                          style={[
                            styles.shineOverlay,
                            {
                              opacity: shineAnim,
                              transform: [
                                {
                                  translateX: shineAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [-100, 100],
                                  }),
                                },
                              ],
                            },
                          ]}
                        />
                      )}
                    </View>
                  )}
                  <TouchableOpacity
                    style={[
                      styles.accountOption,
                      isConnected && styles.connectedAccount
                    ]}
                    onPress={() => 
                      isConnected 
                        ? handleDisconnectAccount(account.id)
                        : handleConnectAccount(account.id)
                    }
                  >
                    <View style={styles.accountInfo}>
                      <View style={[styles.iconContainer, { backgroundColor: `${account.color}20` }]}>
                        <Ionicons 
                          name={account.icon} 
                          size={24} 
                          color={account.color} 
                        />
                      </View>
                      <View style={styles.accountDetails}>
                        <View style={styles.accountHeader}>
                          <Text style={styles.accountName}>{account.name}</Text>
                        </View>
                        <Text style={styles.accountDescription}>{account.description}</Text>
                      </View>
                    </View>
                  
                  <View style={styles.connectionStatus}>
                    {isConnected ? (
                      <View style={styles.connectedBadge}>
                        <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                        <Text style={styles.connectedText}>Connected</Text>
                      </View>
                    ) : (
                      <TouchableOpacity style={styles.connectButton}>
                        <Text style={styles.connectButtonText}>Connect</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </TouchableOpacity>
                </View>
              );
            })}
          </View>

          <View style={styles.skipNote}>
            <Text style={styles.skipText}>
              💡 You can always connect more accounts later in Settings
            </Text>
          </View>
        </ScrollView>

        {/* Continue Button */}
        <TouchableOpacity
          style={globalStyles.button}
          onPress={handleContinue}
        >
          <Text style={globalStyles.buttonText}>
            Continue {connectedAccounts.length > 0 && `(${connectedAccounts.length} connected)`}
          </Text>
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
  accountsContainer: {
    gap: spacing.md,
  },
  accountWrapper: {
    position: 'relative',
    marginTop: spacing.sm,
  },
  accountOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
  },
  connectedAccount: {
    borderColor: colors.success,
    backgroundColor: `${colors.success}10`,
  },
  accountInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  accountDetails: {
    flex: 1,
  },
  accountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  accountName: {
    ...typography.body,
    fontWeight: '600',
    marginRight: spacing.sm,
  },
  popularBadge: {
    position: 'absolute',
    top: -8,
    left: spacing.md,
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 8,
    zIndex: 1,
    elevation: 2,
    overflow: 'hidden',
  },
  popularText: {
    ...typography.caption,
    color: colors.surface,
    fontWeight: '600',
  },
  shineOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 8,
  },
  accountDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  connectionStatus: {
    marginLeft: spacing.md,
  },
  connectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  connectedText: {
    ...typography.bodySmall,
    color: colors.success,
    fontWeight: '600',
  },
  connectButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  connectButtonText: {
    ...typography.bodySmall,
    color: colors.surface,
    fontWeight: '600',
  },
  skipNote: {
    marginTop: spacing.xl,
    padding: spacing.md,
    backgroundColor: `${colors.primary}10`,
    borderRadius: 12,
  },
  skipText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
