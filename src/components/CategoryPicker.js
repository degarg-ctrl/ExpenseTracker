// src/components/CategoryPicker.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { CATEGORIES } from '../constants/categories';
import { COLORS } from '../constants/colors';

export function CategoryPicker({ selected, onSelect }) {
  return (
    <View style={styles.grid}>
      {CATEGORIES.map((cat) => {
        const active = selected === cat.id;
        return (
          <TouchableOpacity
            key={cat.id}
            style={[styles.item, active && { borderColor: cat.color, backgroundColor: cat.color + '18' }]}
            onPress={() => onSelect(cat.id)}
            activeOpacity={0.75}
          >
            <Feather name={cat.icon} size={20} color={active ? cat.color : COLORS.muted} />
            <Text style={[styles.label, active && { color: cat.color }]}>{cat.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid:  { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  item:  { width: '22%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.surface, gap: 5 },
  label: { fontSize: 10, fontWeight: '600', color: COLORS.muted, textAlign: 'center' },
});
