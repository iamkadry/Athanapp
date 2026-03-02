import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import type {PrayerTime, PrayerName} from '../types';
import {formatTime} from '../utils/timeFormatter';
import {theme} from '../utils/theme';
import {useStore} from '../store';

interface Props {
  prayer: PrayerTime;
  isNext: boolean;
  isCurrent: boolean;
}

const PRAYER_ICONS: Record<PrayerName, string> = {
  Fajr: '🌙',
  Dhuhr: '☀️',
  Asr: '🌤',
  Maghrib: '🌅',
  Isha: '🌃',
};

export function PrayerTimeCard({prayer, isNext, isCurrent}: Props) {
  const settings = useStore(s => s.settings);
  const togglePrayerNotification = useStore(s => s.togglePrayerNotification);
  const notifEnabled = settings.notificationsEnabled[prayer.name];

  const containerStyle = [
    styles.container,
    isNext && styles.containerNext,
    isCurrent && styles.containerCurrent,
  ];

  return (
    <View style={containerStyle}>
      <View style={styles.left}>
        <Text style={styles.icon}>{PRAYER_ICONS[prayer.name]}</Text>
        <View>
          <Text style={[styles.name, isNext && styles.nameNext]}>
            {prayer.name}
          </Text>
          {isNext && <Text style={styles.nextLabel}>Next prayer</Text>}
        </View>
      </View>
      <View style={styles.right}>
        <Text style={[styles.time, isNext && styles.timeNext]}>
          {formatTime(prayer.time, settings.timeFormat)}
        </Text>
        <TouchableOpacity
          onPress={() => togglePrayerNotification(prayer.name)}
          style={styles.notifBtn}
          hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
          <Text style={styles.notifIcon}>{notifEnabled ? '🔔' : '🔕'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  containerNext: {
    backgroundColor: theme.colors.highlight,
    borderColor: theme.colors.primary,
  },
  containerCurrent: {
    borderColor: theme.colors.accent,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  icon: {
    fontSize: 22,
  },
  name: {
    color: theme.colors.text,
    fontSize: theme.font.lg,
    fontWeight: '600',
  },
  nameNext: {
    color: theme.colors.primaryLight,
  },
  nextLabel: {
    color: theme.colors.primary,
    fontSize: theme.font.sm,
    marginTop: 2,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  time: {
    color: theme.colors.textMuted,
    fontSize: theme.font.lg,
  },
  timeNext: {
    color: theme.colors.primaryLight,
    fontWeight: '700',
  },
  notifBtn: {
    padding: 2,
  },
  notifIcon: {
    fontSize: 18,
  },
});
