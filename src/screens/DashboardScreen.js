// src/screens/DashboardScreen.js
import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, StatusBar, RefreshControl } from 'react-native';
import { useExpenseStore } from '../store/expenseStore';
import { useOfflineSync } from '../hooks/useOfflineSync';
import { SummaryCards } from '../components/SummaryCards';
import { MonthlyChart } from '../components/MonthlyChart';
import { ExpenseCard } from '../components/ExpenseCard';
import { SkeletonCard } from '../components/ui/SkeletonCard';
import { EmptyState } from '../components/ui/EmptyState';
import { COLORS } from '../constants/colors';

export function DashboardScreen() {
  const { expenses, loading, fetchExpenses, deleteExpense } = useExpenseStore();
  useOfflineSync();

  useEffect(() => { fetchExpenses(); }, []);

  const recentFive = expenses.slice(0, 5);

  const ListHeader = () => (
    <>
      <View style={styles.header}>
        <Text style={styles.wordmark}>SpendSense</Text>
        <Text style={styles.tagline}>Know where it goes</Text>
      </View>
      <SummaryCards expenses={expenses} />
      <MonthlyChart expenses={expenses} />
      <Text style={styles.sectionLabel}>Recent</Text>
    </>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      {loading ? (
        <FlatList
          data={[1, 2, 3, 4, 5]}
          keyExtractor={(i) => String(i)}
          ListHeaderComponent={<View style={styles.header}><Text style={styles.wordmark}>SpendSense</Text><Text style={styles.tagline}>Know where it goes</Text></View>}
          renderItem={() => <SkeletonCard />}
          contentContainerStyle={styles.list}
        />
      ) : (
        <FlatList
          data={recentFive}
          keyExtractor={(item) => item._id}
          ListHeaderComponent={<ListHeader />}
          renderItem={({ item }) => (
            <ExpenseCard expense={item} onDelete={deleteExpense} />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="trending-up"
              title="No expenses yet"
              subtitle="Tap + to log your first expense"
            />
          }
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchExpenses} tintColor={COLORS.accent} />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: COLORS.bg },
  header:       { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 },
  wordmark:     { fontSize: 26, fontWeight: '900', color: COLORS.text, letterSpacing: 1 },
  tagline:      { fontSize: 12, color: COLORS.muted, marginTop: 2, letterSpacing: 0.5 },
  sectionLabel: { fontSize: 11, fontWeight: '600', color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.5, paddingHorizontal: 20, marginBottom: 10 },
  list:         { paddingBottom: 32 },
});
