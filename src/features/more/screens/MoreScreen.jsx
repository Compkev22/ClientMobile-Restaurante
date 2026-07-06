import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';

const ITEMS = [
  { label: 'Cupones', icon: 'percent', route: 'Coupons' },
  { label: 'Eventos', icon: 'calendar', route: 'Events' },
  { label: 'Reservas', icon: 'bookmark', route: 'Reservations' },
  { label: 'Reseñas', icon: 'star', route: 'Reviews' },
];

export default function MoreScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {ITEMS.map((item) => (
        <TouchableOpacity
          key={item.route}
          style={styles.row}
          onPress={() => navigation.navigate(item.route)}
          activeOpacity={0.7}
        >
          <Feather name={item.icon} size={20} color={COLORS.primary} />
          <Text style={styles.label}>{item.label}</Text>
          <Feather name="chevron-right" size={18} color={COLORS.textLight} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { padding: SPACING.lg },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
    backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.md,
    marginBottom: SPACING.sm, borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.sm,
  },
  label: { flex: 1, fontSize: FONT_SIZE.md, fontWeight: '600', color: COLORS.text },
});
