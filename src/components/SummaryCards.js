// src/components/SummaryCards.js
import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { filterToday, filterThisMonth, topCategory, formatCurrency } from '../utils/formatters';
import { getCategoryById } from '../constants/categories';
import { COLORS } from '../constants/colors';

function Card({ label, value, sub, accentColor }) {
  return (
    <View style={[styles.card, { borderTopColor: accentColor, borderTopWidth: 2 }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
      {sub ? <Text style={styles.sub}>{sub}</Text> : null}
    </View>
  );
}

export function SummaryCards({ expenses }) {
  const todayTotal   = useMemo(() => filterToday(expenses).reduce((s, e) => s + e.amount, 0), [expenses]);
  const monthTotal   = useMemo(() => filterThisMonth(expenses).reduce((s, e) => s + e.amount, 0), [expenses]);
  const topCat       = useMemo(() => topCategory(filterThisMonth(expenses)), [expenses]);
  const topCatData   = topCat ? getCategoryById(topCat) : null;

  return (
    <View style={styles.row}>
      <Card label="Today"      value={formatCurrency(todayTotal)} accentColor={COLORS.accent} />
      <Card label="This Month" value={formatCurrency(monthTotal)} accentColor="#AFA9EC" />
      <Card
        label="Top Category"
        value={topCatData?.label || '—'}
        accentColor={topCatData?.color || COLORS.border}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row:   { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 20 },
  card:  { flex: 1, backgroundColor: COLORS.surface, borderRadius: 12, padding: 12 },
  label: { fontSize: 10, fontWeight: '600', color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  value: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  sub:   { fontSize: 11, color: COLORS.muted, marginTop: 2 },
});
