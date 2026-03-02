import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useStore} from '../store';
import {getNextPrayer, getCurrentPrayer} from '../api/prayerTimes';
import {PrayerTimeCard} from '../components/PrayerTimeCard';
import {NextPrayerBanner} from '../components/NextPrayerBanner';
import {HijriDateBadge} from '../components/HijriDateBadge';
import {theme} from '../utils/theme';

export function HomeScreen() {
  const prayerTimes = useStore(s => s.prayerTimes);
  const locationError = useStore(s => s.locationError);

  const nextPrayer = getNextPrayer(prayerTimes);
  const currentPrayer = getCurrentPrayer(prayerTimes);

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.dateText}>{dateStr}</Text>
          <HijriDateBadge />
        </View>

        {locationError ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>
              📍 {locationError}. Please enable location access.
            </Text>
          </View>
        ) : prayerTimes.length === 0 ? (
          <View style={styles.loadingBox}>
            <Text style={styles.loadingText}>Calculating prayer times...</Text>
          </View>
        ) : (
          <>
            <NextPrayerBanner nextPrayer={nextPrayer} />
            <Text style={styles.sectionTitle}>Today's Prayers</Text>
            {prayerTimes.map(prayer => (
              <PrayerTimeCard
                key={prayer.name}
                prayer={prayer}
                isNext={prayer.name === nextPrayer?.name}
                isCurrent={prayer.name === currentPrayer?.name}
              />
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.md,
    paddingTop: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  dateText: {
    color: theme.colors.text,
    fontSize: theme.font.xl,
    fontWeight: '700',
  },
  sectionTitle: {
    color: theme.colors.textMuted,
    fontSize: theme.font.md,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: theme.spacing.sm,
  },
  errorBox: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.error,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: theme.font.md,
    textAlign: 'center',
  },
  loadingBox: {
    padding: theme.spacing.xl,
    alignItems: 'center',
  },
  loadingText: {
    color: theme.colors.textMuted,
    fontSize: theme.font.md,
  },
});
