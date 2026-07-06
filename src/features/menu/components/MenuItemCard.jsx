import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import { useCartStore } from '../../../shared/store/cartStore.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';

export default function MenuItemCard({ item, onPress }) {
  const isProduct = item.type === 'Individual';
  const imageUrl = isProduct
    ? (item.imagen_url?.startsWith('http') ? item.imagen_url : null)
    : (item.image?.url?.startsWith('http') ? item.image.url : null);

  const isAvailable = isProduct ? item.estado === 'Disponible' : item.status === 'Disponible';
  const hasDiscount = !isProduct && item.ComboDiscount > 0;

  const addItem = useCartStore((s) => s.addItem);
  const selectedBranch = useBranchStore((s) => s.selectedBranch);

  const handleQuickAdd = () => {
    if (!selectedBranch) return;
    addItem({
      _id: item._id,
      type: item.type,
      name: isProduct ? item.nombre : item.ComboName,
      price: isProduct ? item.precio : item.ComboPrice,
      quantity: 1,
    }, selectedBranch._id);
  };

  return (
    <TouchableOpacity style={[styles.card, !isAvailable && styles.cardUnavailable]} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.content}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.thumbnail} resizeMode="cover" />
        ) : (
          <View style={styles.thumbnailPlaceholder}>
            <Feather name="image" size={20} color={COLORS.textLight} />
          </View>
        )}
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>{isProduct ? item.nombre : item.ComboName}</Text>
          <Text style={styles.price}>Q{isProduct ? item.precio : item.ComboPrice}</Text>
          <View style={styles.tags}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{isProduct ? item.categoria : 'Combo'}</Text>
            </View>
            {hasDiscount && (
              <View style={styles.discountTag}>
                <Feather name="percent" size={10} color="#fff" />
                <Text style={styles.discountText}>{item.ComboDiscount}%</Text>
              </View>
            )}
            {!isAvailable && (
              <View style={styles.unavailableTag}>
                <Text style={styles.unavailableText}>Agotado</Text>
              </View>
            )}
          </View>
        </View>
        {isAvailable ? (
          <TouchableOpacity style={styles.addButton} onPress={handleQuickAdd}>
            <Feather name="plus" size={18} color="#fff" />
          </TouchableOpacity>
        ) : (
          <Feather name="chevron-right" size={18} color={COLORS.textLight} />
        )}
      </View>
    </TouchableOpacity>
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
  cardUnavailable: {
    opacity: 0.5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: SPACING.md,
  },
  thumbnailPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: SPACING.md,
    backgroundColor: '#f5efe4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  price: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  tags: {
    flexDirection: 'row',
    gap: SPACING.xs,
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#fdecef',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },
  tagText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: COLORS.text,
  },
  discountTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: COLORS.success,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },
  discountText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#fff',
  },
  unavailableTag: {
    backgroundColor: COLORS.warning,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
  },
  unavailableText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
    color: '#fff',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
