// src/components/ui/SkeletonCard.js
import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

function Bone({ style }) {
  const opacity = useRef(new Animated.Value(0.3)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.7, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, [opacity]);
  return <Animated.View style={[{ backgroundColor: COLORS.border, borderRadius: 4, opacity }, style]} />;
}

export function SkeletonCard() {
  return (
    <View style={styles.card}>
      <Bone style={styles.icon} />
      <View style={styles.middle}>
        <Bone style={{ height: 13, width: '55%' }} />
        <Bone style={{ height: 11, width: '35%', marginTop: 6 }} />
      </View>
      <Bone style={styles.amount} />
    </View>
  );
}

const styles = StyleSheet.create({
  card:   { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, marginHorizontal: 16, marginBottom: 10, borderRadius: 12, backgroundColor: COLORS.surface },
  icon:   { width: 40, height: 40, borderRadius: 10 },
  middle: { flex: 1, gap: 4 },
  amount: { width: 64, height: 16 },
});
