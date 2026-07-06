import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SPACING, FONT_SIZE } from '../../../shared/constants/theme.js';

const getCardBrand = (number) => {
  const clean = number.replace(/\s/g, '');
  if (clean.startsWith('4')) return 'VISA';
  if (clean.startsWith('5') || clean.startsWith('2')) return 'MASTERCARD';
  if (clean.startsWith('3')) return 'AMEX';
  return null;
};

export default function CreditCard({ cardNumber, cardHolder, expiry }) {
  const brand = getCardBrand(cardNumber);
  const displayNumber = cardNumber || '0000 0000 0000 0000';
  const displayHolder = cardHolder || 'NOMBRE APELLIDO';
  const displayExpiry = expiry || 'MM/AA';

  return (
    <LinearGradient colors={['#e11d48', '#9f1239', '#7f1d1d']} style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.chip} />
        <Text style={styles.brand}>{brand || ''}</Text>
      </View>

      <Text style={styles.number}>{displayNumber}</Text>

      <View style={styles.bottomRow}>
        <View style={styles.field}>
          <Text style={styles.label}>TITULAR</Text>
          <Text style={styles.value}>{displayHolder}</Text>
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>EXPIRA</Text>
          <Text style={styles.value}>{displayExpiry}</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    minHeight: 180,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chip: {
    width: 40,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#fbbf24',
  },
  brand: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
  },
  number: {
    fontSize: FONT_SIZE.xl,
    fontFamily: 'monospace',
    color: '#fff',
    letterSpacing: 3,
    marginVertical: SPACING.md,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  field: {
    flex: 1,
  },
  label: {
    fontSize: FONT_SIZE.xs,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 2,
  },
  value: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: '#fff',
    textTransform: 'uppercase',
  },
});
