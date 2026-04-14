import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import AppNavigator from './src/navigation/AppNavigator';

type Phase = 'splash' | 'onboarding' | 'main';

export default function App(): React.JSX.Element {
  const [phase, setPhase] = useState<Phase>('splash');

  if (phase === 'splash') {
    return (
      <SafeAreaProvider>
        <SplashScreen onFinish={() => setPhase('onboarding')} />
      </SafeAreaProvider>
    );
  }

  if (phase === 'onboarding') {
    return (
      <SafeAreaProvider>
        <OnboardingScreen onFinish={() => setPhase('main')} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}