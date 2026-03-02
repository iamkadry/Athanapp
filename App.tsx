import React, {useEffect} from 'react';
import {AppState, AppStateStatus, Platform, StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {AppNavigator} from './src/navigation/AppNavigator';
import {useLocation} from './src/hooks/useLocation';
import {usePrayerTimes} from './src/hooks/usePrayerTimes';
import {useStore} from './src/store';
import {AudioService} from './src/services/AudioService';
import {NotificationService} from './src/services/NotificationService';
import {theme} from './src/utils/theme';

function AppInit() {
  // Hooks that fetch location and calculate prayer times reactively
  useLocation();
  usePrayerTimes();

  const prayerTimes = useStore(s => s.prayerTimes);
  const settings = useStore(s => s.settings);

  // Schedule notifications whenever prayer times or settings change
  useEffect(() => {
    if (prayerTimes.length > 0) {
      NotificationService.rescheduleAll(prayerTimes, settings).catch(err =>
        console.warn('NotificationService error:', err),
      );
    }
  }, [prayerTimes, settings]);

  // Reschedule on app foreground (new day coverage)
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      (state: AppStateStatus) => {
        if (state === 'active' && prayerTimes.length > 0) {
          NotificationService.rescheduleAll(prayerTimes, settings).catch(
            console.warn,
          );
        }
      },
    );
    return () => subscription.remove();
  }, [prayerTimes, settings]);

  return null;
}

export default function App() {
  useEffect(() => {
    // Preload Athan audio
    AudioService.preload();

    // Request notification permission
    NotificationService.requestPermission().catch(console.warn);

    // Listen for foreground notification events (play audio)
    const unsubscribe = NotificationService.onForegroundEvent();

    return () => {
      unsubscribe();
      AudioService.release();
    };
  }, []);

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.background}
      />
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: theme.colors.primary,
            background: theme.colors.background,
            card: theme.colors.surface,
            text: theme.colors.text,
            border: theme.colors.border,
            notification: theme.colors.accent,
          },
          fonts: {
            regular: {
              fontFamily:
                Platform.OS === 'ios' ? 'System' : 'sans-serif',
              fontWeight: 'normal' as const,
            },
            medium: {
              fontFamily:
                Platform.OS === 'ios' ? 'System' : 'sans-serif-medium',
              fontWeight: '500' as const,
            },
            bold: {
              fontFamily:
                Platform.OS === 'ios' ? 'System' : 'sans-serif',
              fontWeight: '700' as const,
            },
            heavy: {
              fontFamily:
                Platform.OS === 'ios' ? 'System' : 'sans-serif',
              fontWeight: '900' as const,
            },
          },
        }}>
        <AppInit />
        <AppNavigator />
      </NavigationContainer>
    </>
  );
}
