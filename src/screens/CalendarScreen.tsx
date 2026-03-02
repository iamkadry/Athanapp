import React, {useMemo, useState} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {gregorianToHijri} from '../utils/hijriConverter';
import {theme} from '../utils/theme';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function buildCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }
  return cells;
}

export function CalendarScreen() {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const cells = useMemo(
    () => buildCalendarDays(viewYear, viewMonth),
    [viewYear, viewMonth],
  );

  const todayHijri = gregorianToHijri(today);

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(y => y - 1);
    } else {
      setViewMonth(m => m - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(y => y + 1);
    } else {
      setViewMonth(m => m + 1);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Today's Hijri date */}
        <View style={styles.hijriCard}>
          <Text style={styles.hijriLabel}>Today in Hijri</Text>
          <Text style={styles.hijriDate}>
            {todayHijri.day} {todayHijri.monthName}
          </Text>
          <Text style={styles.hijriYear}>{todayHijri.year} AH</Text>
        </View>

        {/* Month navigation */}
        <View style={styles.monthNav}>
          <TouchableOpacity onPress={prevMonth} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
            <Text style={styles.navArrow}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.monthTitle}>
            {MONTHS[viewMonth]} {viewYear}
          </Text>
          <TouchableOpacity onPress={nextMonth} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
            <Text style={styles.navArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Day headers */}
        <View style={styles.grid}>
          {DAYS.map(d => (
            <View key={d} style={styles.dayHeader}>
              <Text style={styles.dayHeaderText}>{d}</Text>
            </View>
          ))}

          {/* Calendar cells */}
          {cells.map((day, idx) => {
            if (!day) {
              return <View key={`empty-${idx}`} style={styles.cell} />;
            }

            const cellDate = new Date(viewYear, viewMonth, day);
            const hijri = gregorianToHijri(cellDate);
            const isToday =
              day === today.getDate() &&
              viewMonth === today.getMonth() &&
              viewYear === today.getFullYear();

            return (
              <View
                key={`day-${day}`}
                style={[styles.cell, isToday && styles.cellToday]}>
                <Text style={[styles.dayNum, isToday && styles.dayNumToday]}>
                  {day}
                </Text>
                <Text style={[styles.hijriDay, isToday && styles.hijriDayToday]}>
                  {hijri.day}
                </Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.legend}>Small number = Hijri day</Text>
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
  hijriCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  hijriLabel: {
    color: theme.colors.textMuted,
    fontSize: theme.font.sm,
    marginBottom: theme.spacing.xs,
  },
  hijriDate: {
    color: theme.colors.primaryLight,
    fontSize: theme.font.xxl,
    fontWeight: '700',
  },
  hijriYear: {
    color: theme.colors.textMuted,
    fontSize: theme.font.md,
    marginTop: theme.spacing.xs,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
  },
  navArrow: {
    color: theme.colors.primary,
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 36,
  },
  monthTitle: {
    color: theme.colors.text,
    fontSize: theme.font.xl,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayHeader: {
    width: '14.28%',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  dayHeaderText: {
    color: theme.colors.textDim,
    fontSize: theme.font.sm,
    fontWeight: '600',
  },
  cell: {
    width: '14.28%',
    aspectRatio: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.sm,
    marginVertical: 2,
  },
  cellToday: {
    backgroundColor: theme.colors.highlight,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  dayNum: {
    color: theme.colors.text,
    fontSize: theme.font.md,
    fontWeight: '500',
  },
  dayNumToday: {
    color: theme.colors.primaryLight,
    fontWeight: '700',
  },
  hijriDay: {
    color: theme.colors.textDim,
    fontSize: theme.font.sm - 1,
  },
  hijriDayToday: {
    color: theme.colors.primary,
  },
  legend: {
    color: theme.colors.textDim,
    fontSize: theme.font.sm,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
});
