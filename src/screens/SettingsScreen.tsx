import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useStore} from '../store';
import {theme} from '../utils/theme';
import type {CalculationMethodKey, MadhabKey, PrayerName} from '../types';

const CALCULATION_METHODS: {key: CalculationMethodKey; label: string}[] = [
  {key: 'MuslimWorldLeague', label: 'Muslim World League'},
  {key: 'NorthAmerica', label: 'North America (ISNA)'},
  {key: 'Egyptian', label: 'Egyptian Authority'},
  {key: 'UmmAlQura', label: 'Umm Al-Qura (Makkah)'},
  {key: 'Kuwait', label: 'Kuwait'},
  {key: 'Qatar', label: 'Qatar'},
  {key: 'Singapore', label: 'Singapore'},
  {key: 'Turkey', label: 'Turkey'},
  {key: 'Karachi', label: 'University of Islamic Sciences, Karachi'},
];

const PRAYERS: PrayerName[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export function SettingsScreen() {
  const settings = useStore(s => s.settings);
  const updateSettings = useStore(s => s.updateSettings);
  const togglePrayerNotification = useStore(s => s.togglePrayerNotification);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Calculation Method */}
        <Text style={styles.sectionTitle}>Calculation Method</Text>
        <View style={styles.card}>
          {CALCULATION_METHODS.map((m, i) => (
            <TouchableOpacity
              key={m.key}
              style={[
                styles.methodRow,
                i < CALCULATION_METHODS.length - 1 && styles.methodRowBorder,
              ]}
              onPress={() =>
                updateSettings({calculationMethod: m.key})
              }>
              <Text style={styles.methodLabel}>{m.label}</Text>
              {settings.calculationMethod === m.key && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Madhab */}
        <Text style={styles.sectionTitle}>Asr Calculation (Madhab)</Text>
        <View style={styles.card}>
          {(['Shafi', 'Hanafi'] as MadhabKey[]).map((m, i) => (
            <TouchableOpacity
              key={m}
              style={[styles.methodRow, i === 0 && styles.methodRowBorder]}
              onPress={() => updateSettings({madhab: m})}>
              <Text style={styles.methodLabel}>{m}</Text>
              {settings.madhab === m && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Time Format */}
        <Text style={styles.sectionTitle}>Time Format</Text>
        <View style={styles.card}>
          {(['12h', '24h'] as const).map((f, i) => (
            <TouchableOpacity
              key={f}
              style={[styles.methodRow, i === 0 && styles.methodRowBorder]}
              onPress={() => updateSettings({timeFormat: f})}>
              <Text style={styles.methodLabel}>{f === '12h' ? '12-hour (AM/PM)' : '24-hour'}</Text>
              {settings.timeFormat === f && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Audio */}
        <Text style={styles.sectionTitle}>Athan Audio</Text>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View>
              <Text style={styles.switchLabel}>Play Athan at prayer time</Text>
              <Text style={styles.switchSub}>
                Plays over silent mode on iOS
              </Text>
            </View>
            <Switch
              value={settings.audioEnabled}
              onValueChange={v => updateSettings({audioEnabled: v})}
              trackColor={{
                false: theme.colors.border,
                true: theme.colors.primary,
              }}
              thumbColor={theme.colors.text}
            />
          </View>
        </View>

        {/* Notifications per prayer */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.card}>
          {PRAYERS.map((prayer, i) => (
            <View
              key={prayer}
              style={[
                styles.switchRow,
                i < PRAYERS.length - 1 && styles.methodRowBorder,
              ]}>
              <Text style={styles.switchLabel}>{prayer}</Text>
              <Switch
                value={settings.notificationsEnabled[prayer]}
                onValueChange={() => togglePrayerNotification(prayer)}
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.accent,
                }}
                thumbColor={theme.colors.text}
              />
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Athan App</Text>
          <Text style={styles.footerSub}>
            Prayer times are calculated offline. No data is collected.
          </Text>
        </View>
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
  sectionTitle: {
    color: theme.colors.textMuted,
    fontSize: theme.font.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  methodRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  methodLabel: {
    color: theme.colors.text,
    fontSize: theme.font.md,
    flex: 1,
  },
  checkmark: {
    color: theme.colors.accent,
    fontSize: theme.font.lg,
    fontWeight: '700',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  switchLabel: {
    color: theme.colors.text,
    fontSize: theme.font.md,
  },
  switchSub: {
    color: theme.colors.textMuted,
    fontSize: theme.font.sm,
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    marginTop: theme.spacing.xxl,
    marginBottom: theme.spacing.xl,
    gap: theme.spacing.sm,
  },
  footerText: {
    color: theme.colors.textMuted,
    fontSize: theme.font.lg,
    fontWeight: '700',
  },
  footerSub: {
    color: theme.colors.textDim,
    fontSize: theme.font.sm,
    textAlign: 'center',
  },
});
