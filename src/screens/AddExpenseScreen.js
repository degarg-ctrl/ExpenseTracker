// src/screens/AddExpenseScreen.js
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar, ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { useExpenseStore } from '../store/expenseStore';
import { CategoryPicker } from '../components/CategoryPicker';
import { COLORS } from '../constants/colors';

export function AddExpenseScreen({ navigation }) {
  const { addExpense } = useExpenseStore();
  const [amount,   setAmount]   = useState('');
  const [category, setCategory] = useState('food');
  const [note,     setNote]     = useState('');
  const [saving,   setSaving]   = useState(false);

  const handleSubmit = async () => {
    const parsed = parseFloat(amount);
    if (!amount || isNaN(parsed) || parsed <= 0) {
      Alert.alert('Invalid amount', 'Please enter a positive number.');
      return;
    }
    setSaving(true);
    const result = await addExpense({ amount: parsed, category, note: note.trim() });
    setSaving(false);
    if (result.success) {
      setAmount('');
      setNote('');
      setCategory('food');
      navigation.navigate('Dashboard');
    } else {
      Alert.alert('Error', result.error || 'Could not save expense.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        <View style={styles.header}>
          <Text style={styles.title}>Add Expense</Text>
        </View>

        {/* Amount */}
        <Text style={styles.fieldLabel}>Amount (₹)</Text>
        <View style={styles.amountRow}>
          <Text style={styles.rupee}>₹</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="0.00"
            placeholderTextColor={COLORS.muted}
            maxLength={10}
          />
        </View>

        {/* Category */}
        <Text style={styles.fieldLabel}>Category</Text>
        <CategoryPicker selected={category} onSelect={setCategory} />

        {/* Note */}
        <Text style={[styles.fieldLabel, { marginTop: 20 }]}>Note (optional)</Text>
        <TextInput
          style={styles.noteInput}
          value={note}
          onChangeText={setNote}
          placeholder="What was this for?"
          placeholderTextColor={COLORS.muted}
          maxLength={200}
          multiline
        />

        {/* Submit */}
        <TouchableOpacity
          style={[styles.btn, saving && { opacity: 0.6 }]}
          onPress={handleSubmit}
          disabled={saving}
          activeOpacity={0.8}
        >
          {saving
            ? <ActivityIndicator color={COLORS.bg} />
            : <Text style={styles.btnText}>Save Expense</Text>
          }
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: COLORS.bg },
  scroll:      { padding: 20, paddingBottom: 48 },
  header:      { marginBottom: 28 },
  title:       { fontSize: 24, fontWeight: '800', color: COLORS.text, letterSpacing: -0.5 },
  fieldLabel:  { fontSize: 11, fontWeight: '600', color: COLORS.muted, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 },
  amountRow:   { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 12, paddingHorizontal: 16, marginBottom: 24, borderWidth: 0.5, borderColor: COLORS.border },
  rupee:       { fontSize: 22, color: COLORS.muted, marginRight: 4 },
  amountInput: { flex: 1, fontSize: 32, fontWeight: '700', color: COLORS.text, paddingVertical: 16 },
  noteInput:   { backgroundColor: COLORS.surface, borderRadius: 12, padding: 14, color: COLORS.text, fontSize: 14, minHeight: 80, textAlignVertical: 'top', borderWidth: 0.5, borderColor: COLORS.border, marginBottom: 28 },
  btn:         { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  btnText:     { fontSize: 16, fontWeight: '700', color: COLORS.bg },
});
