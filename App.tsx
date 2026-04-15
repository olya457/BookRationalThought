import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import AppNavigator from './src/navigation/AppNavigator';
import { vaultStore } from './src/store/vaultStore';

type Phase = 'splash' | 'onboarding' | 'main';

export default function App(): React.JSX.Element {
  const [phase, setPhase] = useState<Phase>('splash');
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const init = async (): Promise<void> => {
      await vaultStore.load();

      if (mounted) {
        setStorageReady(true);
      }
    };

    init();

    return () => {
      mounted = false;
    };
  }, []);

  if (!storageReady) {
    return (
      <SafeAreaProvider>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#7A130F',
          }}
        >
          <ActivityIndicator size="large" color="#FFF8E1" />
        </View>
      </SafeAreaProvider>
    );
  }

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