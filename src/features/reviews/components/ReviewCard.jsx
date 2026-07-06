import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import { formatDate } from '../../../shared/utils/formatters.js';

export default function ReviewCard({ review, onEdit, onToggle }) {
  return (
    <View style={[styles.card, review.isDeleted && styles.cardDeleted]}>
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Feather key={i} name="star" size={16} color={i <= review.rating ? '#facc15' : COLORS.border} />
        ))}
      </View>

      <Text style={styles.branch}>{review.branch?.name || 'Sucursal'}</Text>
      <Text style={styles.date}>{formatDate(review.createdAt)}</Text>
      <Text style={styles.comment}>{review.comment || 'Sin comentario.'}</Text>

      <View style={styles.footer}>
        <View style={[styles.statusBadge, { backgroundColor: review.isDeleted ? '#fef2f2' : '#f0fdf4' }]}>
          <Text style={[styles.statusText, { color: review.isDeleted ? COLORS.error : COLORS.success }]}>
            {review.isDeleted ? 'Eliminada' : 'Activa'}
          </Text>
        </View>

        <View style={styles.actions}>
          {!review.isDeleted && (
            <TouchableOpacity style={styles.actionButton} onPress={() => onEdit(review)}>
              <Feather name="edit-2" size={14} color={COLORS.primary} />
              <Text style={styles.actionText}>Editar</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.actionButton} onPress={() => onToggle(review._id)}>
            <Feather name={review.isDeleted ? 'refresh-cw' : 'trash-2'} size={14} color={review.isDeleted ? COLORS.success : COLORS.error} />
            <Text style={[styles.actionText, { color: review.isDeleted ? COLORS.success : COLORS.error }]}>
              {review.isDeleted ? 'Restaurar' : 'Eliminar'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  cardDeleted: {
    opacity: 0.6,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: SPACING.xs,
  },
  branch: {
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  date: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  comment: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    fontStyle: 'italic',
    marginBottom: SPACING.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '500',
    color: COLORS.primary,
  },
});
