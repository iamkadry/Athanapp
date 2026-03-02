import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, Text, View} from 'react-native';
import {theme} from '../utils/theme';

interface Props {
  qiblaDegrees: number | null;
  bearing: number | null;
}

export function QiblaCompass({qiblaDegrees, bearing}: Props) {
  const rotation = useRef(new Animated.Value(0)).current;
  const prevAngle = useRef(0);

  useEffect(() => {
    if (qiblaDegrees === null) {
      return;
    }

    // Shortest-path rotation: avoid spinning 359° the wrong way
    let delta = qiblaDegrees - prevAngle.current;
    if (delta > 180) {
      delta -= 360;
    }
    if (delta < -180) {
      delta += 360;
    }
    const target = prevAngle.current + delta;
    prevAngle.current = target;

    Animated.timing(rotation, {
      toValue: target,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [qiblaDegrees, rotation]);

  const rotate = rotation.interpolate({
    inputRange: [-360, 360],
    outputRange: ['-360deg', '360deg'],
  });

  if (qiblaDegrees === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Getting compass data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Compass ring */}
      <View style={styles.ring}>
        {/* Cardinal labels */}
        {(['N', 'E', 'S', 'W'] as const).map((dir, i) => (
          <Text
            key={dir}
            style={[styles.cardinal, styles[`cardinal${dir}` as keyof typeof styles]]}
          >
            {dir}
          </Text>
        ))}

        {/* Needle */}
        <Animated.View style={[styles.needleContainer, {transform: [{rotate}]}]}>
          {/* Kaaba icon as needle tip */}
          <View style={styles.needleTip}>
            <Text style={styles.kaabaIcon}>🕋</Text>
          </View>
          <View style={styles.needleBody} />
          <View style={styles.needleTail} />
        </Animated.View>
      </View>

      <Text style={styles.degrees}>
        {Math.round(bearing ?? 0)}° toward Mecca
      </Text>
    </View>
  );
}

const RING_SIZE = 260;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  loading: {
    color: theme.colors.textMuted,
    fontSize: theme.font.md,
  },
  ring: {
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 3,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cardinal: {
    position: 'absolute',
    color: theme.colors.textMuted,
    fontSize: theme.font.md,
    fontWeight: '700',
  },
  cardinalN: {top: 10, alignSelf: 'center', color: theme.colors.primary},
  cardinalS: {bottom: 10, alignSelf: 'center'},
  cardinalE: {right: 14, top: RING_SIZE / 2 - 10},
  cardinalW: {left: 14, top: RING_SIZE / 2 - 10},
  needleContainer: {
    alignItems: 'center',
    height: RING_SIZE * 0.7,
    justifyContent: 'space-between',
  },
  needleTip: {
    alignItems: 'center',
  },
  kaabaIcon: {
    fontSize: 32,
  },
  needleBody: {
    width: 3,
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
  },
  needleTail: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.textDim,
  },
  degrees: {
    marginTop: theme.spacing.xl,
    color: theme.colors.text,
    fontSize: theme.font.xl,
    fontWeight: '600',
  },
});
