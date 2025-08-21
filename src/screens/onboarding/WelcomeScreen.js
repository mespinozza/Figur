import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, globalStyles } from '../../styles/globalStyles';

export default function WelcomeScreen({ navigation }) {
  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryLight]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.content}>
          {/* Logo/Icon */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Ionicons name="calculator" size={48} color={colors.surface} />
            </View>
            <Text style={styles.title}>Figur</Text>
            <Text style={styles.subtitle}>
              Smart tax tracking for creators & freelancers
            </Text>
          </View>

          {/* Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.feature}>
              <Ionicons name="link" size={24} color={colors.surface} />
              <Text style={styles.featureText}>Connect all your income sources</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="pie-chart" size={24} color={colors.surface} />
              <Text style={styles.featureText}>Auto-categorize transactions</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="calendar" size={24} color={colors.surface} />
              <Text style={styles.featureText}>Never miss a tax deadline</Text>
            </View>
            <View style={styles.feature}>
              <Ionicons name="document-text" size={24} color={colors.surface} />
              <Text style={styles.featureText}>Export ready-to-file reports</Text>
            </View>
          </View>

          {/* CTA Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.getStartedButton}
              onPress={() => navigation.navigate('Jurisdiction')}
            >
              <Text style={styles.buttonText}>Get Started 🚀</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => {
                // TODO: Add demo/preview functionality
                navigation.navigate('Jurisdiction');
              }}
            >
              <Text style={styles.secondaryButtonText}>Take a Quick Tour</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreaContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.surface,
    marginBottom: spacing.sm,
    fontSize: 36,
  },
  subtitle: {
    ...typography.body,
    color: colors.surface,
    textAlign: 'center',
    opacity: 0.9,
  },
  featuresContainer: {
    marginVertical: spacing.xl,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  featureText: {
    ...typography.body,
    color: colors.surface,
    marginLeft: spacing.md,
    opacity: 0.9,
  },
  buttonContainer: {
    gap: spacing.sm,
  },
  getStartedButton: {
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: colors.surface,
    paddingVertical: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    ...typography.body,
    color: colors.surface,
    fontWeight: '600',
  },
});
