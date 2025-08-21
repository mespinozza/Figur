import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from '../screens/onboarding/WelcomeScreen';
import JurisdictionScreen from '../screens/onboarding/JurisdictionScreen';
import ConnectAccountsScreen from '../screens/onboarding/ConnectAccountsScreen';
import SetupPreferencesScreen from '../screens/onboarding/SetupPreferencesScreen';

const Stack = createStackNavigator();

export default function OnboardingNavigator({ onComplete }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Jurisdiction" component={JurisdictionScreen} />
      <Stack.Screen name="ConnectAccounts" component={ConnectAccountsScreen} />
      <Stack.Screen name="SetupPreferences">
        {(props) => (
          <SetupPreferencesScreen {...props} onComplete={onComplete} />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
