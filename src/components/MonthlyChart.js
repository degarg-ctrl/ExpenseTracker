// src/components/MonthlyChart.js
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { groupByMonth } from '../utils/formatters';
import { COLORS } from '../constants/colors';

const CHART_WIDTH = Dimensions.get('window').width - 64;

export function MonthlyChart({ expenses }) {
  const monthData = useMemo(() => groupByMonth(expenses, 6), [expenses]);

  const barData = monthData.map((d) => ({
    value: d.total,
    label: d.month,
    frontColor: d.total > 0 ? COLORS.accent : COLORS.border,
    topLabelComponent: () => null,
  }));

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Last 6 Months</Text>
      <BarChart
        data={barData}
        width={CHART_WIDTH}
        height={140}
        barWidth={32}
        spacing={16}
        roundedTop
        hideRules
        hideAxesAndRules={false}
        rulesColor={COLORS.border}
        rulesType="dashed"
        xAxisColor={COLORS.border}
        yAxisColor="transparent"
        yAxisTextStyle={{ color: COLORS.muted, fontSize: 9 }}
        xAxisLabelTextStyle={{ color: COLORS.muted, fontSize: 10, fontWeight: '600' }}
        noOfSections={4}
        yAxisLabelPrefix="₹"
        yAxisLabelSuffix=""
        formatYLabel={(v) => {
          const n = Number(v);
          return n >= 1000 ? `${(n / 1000).toFixed(0)}k` : `${n}`;
        }}
        isAnimated
        animationDuration={400}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: 16, marginBottom: 20, backgroundColor: COLORS.surface, borderRadius: 14, paddingTop: 14, paddingBottom: 12, paddingHorizontal: 16 },
  title: { fontSize: 12, fontWeight: '600', color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 },
});