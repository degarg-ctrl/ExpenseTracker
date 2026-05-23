// src/screens/HistoryScreen.js
import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import { format, isSameMonth, subMonths } from 'date-fns';
import { useExpenseStore } from '../store/expenseStore';
import { ExpenseCard } from '../components/ExpenseCard';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import { EmptyState } from '../components/ui/EmptyState';
import { COLORS } from '../constants/colors';

// Build last 6 months as filter options
function buildMonthOptions() {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const d = subMonths(now, i);
    return { label: format(d, 'MMM yyyy'), date: d };
  });
}

export function HistoryScreen() {
  const { expenses, loading, deleteExpense } = useExpenseStore();
  const months = useMemo(() => buildMonthOptions(), []);
  const [selectedMonth, setSelectedMonth] = useState(months[0]);

  const filtered = useMemo(
    () => expenses.filter((e) => isSameMonth(new Date(e.date), selectedMonth.date)),
    [expenses, selectedMonth]
  );

  const monthTotal = useMemo(
    () => filtered.reduce((s, e) => s + e.amount, 0),
    [filtered]
  );

  const ListHeader = () => (
    <>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        <Text style={styles.total}>
          ₹{monthTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </Text>
      </View>

      {/* Month filter pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
        {months.map((m) => {
          const active = m.label === selectedMonth.label;
          return (
            <TouchableOpacity
              key={m.label}
              style={[styles.pill, active && { backgroundColor: COLORS.accent }]}
              onPress={() => setSelectedMonth(m)}
            >
              <Text style={[styles.pillText, active && { color: COLORS.bg }]}>{m.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Text style={styles.count}>{filtered.length} expenses</Text>
    </>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <FlatList data={[1,2,3,4,5]} keyExtractor={(i) => String(i)} renderItem={() => <SkeletonCard />} ListHeaderComponent={<ListHeader />} contentContainerStyle={styles.list} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={<ListHeader />}
        renderItem={({ item }) => <ExpenseCard expense={item} onDelete={deleteExpense} />}
        ListEmptyComponent={<EmptyState icon="calendar" title="No expenses" subtitle={`Nothing logged for ${selectedMonth.label}`} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:     { flex: 1, backgroundColor: COLORS.bg },
  header:   { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 16 },
  title:    { fontSize: 24, fontWeight: '800', color: COLORS.text, letterSpacing: -0.5 },
  total:    { fontSize: 18, fontWeight: '700', color: COLORS.accent },
  pills:    { paddingHorizontal: 16, gap: 8, flexDirection: 'row', marginBottom: 12 },
  pill:     { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: COLORS.surface, borderWidth: 0.5, borderColor: COLORS.border },
  pillText: { fontSize: 12, fontWeight: '600', color: COLORS.muted },
  count:    { fontSize: 11, color: COLORS.muted, paddingHorizontal: 20, marginBottom: 10 },
  list:     { paddingBottom: 32 },
});
