import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {gregorianToHijri, formatHijriDate} from '../utils/hijriConverter';
import {theme} from '../utils/theme';

export function HijriDateBadge() {
  const hijri = gregorianToHijri(new Date());
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{formatHijriDate(hijri)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  text: {
    color: theme.colors.primary,
    fontSize: theme.font.sm,
    fontWeight: '600',
  },
});
