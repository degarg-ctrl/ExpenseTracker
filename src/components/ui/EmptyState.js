// src/components/ui/EmptyState.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/colors';

export function EmptyState({ icon = 'inbox', title = 'Nothing here', subtitle }) {
  return (
    <View style={styles.wrap}>
      <Feather name={icon} size={44} color={COLORS.border} />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap:  { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingTop: 60 },
  title: { fontSize: 16, fontWeight: '600', color: COLORS.muted },
  sub:   { fontSize: 13, color: COLORS.border, textAlign: 'center', paddingHorizontal: 32 },
});
