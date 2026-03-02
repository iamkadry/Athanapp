import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import type {PrayerTime} from '../types';
import {useCountdown} from '../hooks/useCountdown';
import {theme} from '../utils/theme';

interface Props {
  nextPrayer: PrayerTime | null;
}

export function NextPrayerBanner({nextPrayer}: Props) {
  const countdown = useCountdown(nextPrayer?.time ?? null);

  if (!nextPrayer) {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>All prayers done for today</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Next prayer</Text>
      <Text style={styles.prayerName}>{nextPrayer.name}</Text>
      <Text style={styles.countdown}>in {countdown}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  label: {
    color: theme.colors.textMuted,
    fontSize: theme.font.md,
    marginBottom: theme.spacing.xs,
  },
  prayerName: {
    color: theme.colors.primaryLight,
    fontSize: theme.font.xxxl,
    fontWeight: '700',
  },
  countdown: {
    color: theme.colors.text,
    fontSize: theme.font.xl,
    marginTop: theme.spacing.xs,
  },
});
