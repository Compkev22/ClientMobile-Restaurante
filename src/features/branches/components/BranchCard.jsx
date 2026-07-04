import { Feather } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';

export default function BranchCard({ branch, isSelected, onPress }) {
  const rawUrl = branch.Photos?.[0]?.ImageURL || branch.Photos?.[0]?.ImgaeURL;
  const imageUrl = rawUrl?.startsWith('http') ? rawUrl : null;

  return (
    <TouchableOpacity style={[styles.card, isSelected && styles.cardSelected]} onPress={onPress} activeOpacity={0.7}>
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={styles.photo} resizeMode="cover" />
      ) : (
        <View style={styles.photoPlaceholder}>
          <Feather name="image" size={28} color={COLORS.textLight} />
        </View>
      )}

      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>{branch.name}</Text>
        {isSelected && (
          <View style={styles.activeBadge}>
            <Feather name="check-circle" size={14} color={COLORS.primary} />
            <Text style={styles.activeText}>Activa</Text>
          </View>
        )}
      </View>

      <View style={styles.row}>
        <Feather name="map-pin" size={14} color={COLORS.accent} />
        <Text style={styles.info} numberOfLines={1}>{branch.address} — Zona {branch.zone}</Text>
      </View>

      <View style={styles.row}>
        <Feather name="phone" size={14} color={COLORS.accent} />
        <Text style={styles.info}>{branch.phone}</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{branch.Category}</Text>
        </View>
        <Text style={styles.schedule}>{branch.OpenedAt} — {branch.ClosedAt}</Text>
        {branch.hasDriveThru && (
          <View style={styles.tag}>
            <Feather name="truck" size={12} color={COLORS.primary} />
            <Text style={styles.tagDriveThru}>Drive-Thru</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  photo: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: SPACING.sm,
  },
  photoPlaceholder: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 2,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  cardSelected: {
    borderColor: COLORS.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  name: {
    fontSize: FONT_SIZE.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  activeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: COLORS.primary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  info: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.textLight,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    flexWrap: 'wrap',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fdecef',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 8,
  },
  tagText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: COLORS.text,
  },
  tagDriveThru: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: COLORS.primary,
  },
  schedule: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.textLight,
  },
});