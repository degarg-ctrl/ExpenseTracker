// src/components/ExpenseCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { getCategoryById } from '../constants/categories';
import { formatCurrency, formatDate } from '../utils/formatters';
import { COLORS } from '../constants/colors';

export function ExpenseCard({ expense, onDelete }) {
  const cat = getCategoryById(expense.category);

  const confirmDelete = () => {
    Alert.alert(
      'Delete Expense',
      `Remove "${cat.label}" expense of ${formatCurrency(expense.amount)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(expense._id) },
      ]
    );
  };

  return (
    <View style={styles.card}>
      {/* Category icon bubble */}
      <View style={[styles.iconBubble, { backgroundColor: cat.color + '22' }]}>
        <Feather name={cat.icon} size={18} color={cat.color} />
      </View>

      {/* Text */}
      <View style={styles.middle}>
        <Text style={styles.label}>{cat.label}</Text>
        {expense.note ? (
          <Text style={styles.note} numberOfLines={1}>{expense.note}</Text>
        ) : (
          <Text style={styles.note}>{formatDate(expense.date)}</Text>
        )}
      </View>

      {/* Amount + delete */}
      <View style={styles.right}>
        <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
        <TouchableOpacity onPress={confirmDelete} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Feather name="trash-2" size={15} color={COLORS.muted} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card:       { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, paddingHorizontal: 16, marginHorizontal: 16, marginBottom: 8, borderRadius: 12, backgroundColor: COLORS.surface },
  iconBubble: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  middle:     { flex: 1 },
  label:      { fontSize: 14, fontWeight: '600', color: COLORS.text },
  note:       { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  right:      { alignItems: 'flex-end', gap: 6 },
  amount:     { fontSize: 15, fontWeight: '700', color: COLORS.text },
});
