import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useQibla} from '../hooks/useQibla';
import {QiblaCompass} from '../components/QiblaCompass';
import {useStore} from '../store';
import {theme} from '../utils/theme';

export function QiblaScreen() {
  const coordinates = useStore(s => s.coordinates);
  const {qiblaDegrees, bearing} = useQibla();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Qibla Direction</Text>
        <Text style={styles.subtitle}>Compass pointing toward Mecca</Text>

        {!coordinates ? (
          <View style={styles.noLocation}>
            <Text style={styles.noLocationText}>
              📍 Enable location to find Qibla direction
            </Text>
          </View>
        ) : (
          <QiblaCompass qiblaDegrees={qiblaDegrees} bearing={bearing} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.font.xxl,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: theme.font.md,
    marginBottom: theme.spacing.xl,
  },
  noLocation: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  noLocationText: {
    color: theme.colors.textMuted,
    fontSize: theme.font.md,
    textAlign: 'center',
  },
});
