import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import { formatDate } from '../../../shared/utils/formatters.js';

export default function CouponCard({ coupon }) {
  const isUsed = coupon.usedCount >= coupon.usageLimit;
  const remaining = coupon.usageLimit - coupon.usedCount;
  const progress = coupon.usageLimit > 0 ? coupon.usedCount / coupon.usageLimit : 0;

  const expirationDate = new Date(coupon.expirationDate);
  const now = new Date();
  const daysUntilExpiry = Math.ceil((expirationDate - now) / (1000 * 60 * 60 * 24));
  const isExpiringSoon = daysUntilExpiry <= 7 && daysUntilExpiry > 0 && !isUsed;

  return (
    <View style={[styles.card, isUsed && styles.cardUsed]}>
      <View style={styles.header}>
        <Text style={styles.discount}>{coupon.discountPercentage}%</Text>
        <Text style={styles.discountLabel}>DESCUENTO</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.code}>{coupon.code}</Text>
        <Text style={styles.expiry}>Válido hasta {formatDate(coupon.expirationDate)}</Text>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.min(progress * 100, 100)}%` }]} />
          </View>
          <Text style={styles.progressText}>{remaining} usos restantes</Text>
        </View>

        <View style={styles.tags}>
          {isUsed && (
            <View style={styles.tagUsed}>
              <Feather name="x-circle" size={12} color="#fff" />
              <Text style={styles.tagUsedText}>Agotado</Text>
            </View>
          )}
          {isExpiringSoon && (
            <View style={styles.tagExpiring}>
              <Feather name="clock" size={12} color="#fff" />
              <Text style={styles.tagExpiringText}>Por vencer</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  cardUsed: {
    opacity: 0.6,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
  },
  discount: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: 'bold',
    color: '#fff',
  },
  discountLabel: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: 2,
  },
  body: {
    padding: SPACING.md,
  },
  code: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.xs,
    letterSpacing: 2,
  },
  expiry: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  progressContainer: {
    marginBottom: SPACING.sm,
  },
  progressBar: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    marginBottom: SPACING.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  progressText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  tags: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  tagUsed: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagUsedText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#fff',
  },
  tagExpiring: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.warning,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagExpiringText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#fff',
  },
});
