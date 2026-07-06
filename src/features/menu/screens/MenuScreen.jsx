import React, { useState, useLayoutEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import Input from '../../../shared/components/common/Input.jsx';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { useCartStore } from '../../../shared/store/cartStore.js';
import useMenu from '../hooks/useMenu.js';
import MenuItemCard from '../components/MenuItemCard.jsx';
import ProductDetailModal from './ProductDetailModal.jsx';
import ComboDetailModal from './ComboDetailModal.jsx';

export default function MenuScreen() {
  const navigation = useNavigation();
  const { items, loading, error, category, setCategory, categories, search, setSearch, selectedBranch } = useMenu();
  const [detailItem, setDetailItem] = useState(null);
  const [comboId, setComboId] = useState(null);
  const cartItems = useCartStore((s) => s.items);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity style={styles.cartButton} onPress={() => navigation.navigate('Cart')}>
          <Feather name="shopping-cart" size={20} color="#fff" />
          {cartItems.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartItems.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      ),
    });
  }, [navigation, cartItems.length]);

  const onPressItem = (item) => {
    if (item.type === 'Individual') {
      setDetailItem(item);
    } else {
      setComboId(item._id);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {!selectedBranch && (
          <View style={styles.banner}>
            <Feather name="info" size={16} color={COLORS.accent} />
            <Text style={styles.bannerText}>Selecciona una sucursal para ver los combos disponibles</Text>
          </View>
        )}

        <Input
          placeholder="Buscar productos o combos..."
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, category === cat && styles.chipActive]}
              onPress={() => setCategory(cat)}
            >
              <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : items.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="search" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No hay productos que coincidan con tu búsqueda</Text>
          </View>
        ) : (
          items.map((item) => (
            <MenuItemCard key={item._id} item={item} onPress={() => onPressItem(item)} />
          ))
        )}
      </ScrollView>

      <ProductDetailModal visible={!!detailItem} onClose={() => setDetailItem(null)} product={detailItem} />
      <ComboDetailModal visible={!!comboId} onClose={() => setComboId(null)} comboId={comboId} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5efe4',
  },
  content: {
    padding: SPACING.lg,
  },
  cartButton: {
    marginRight: SPACING.md,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -8,
    backgroundColor: COLORS.error,
    borderRadius: 10,
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: '#fdecef',
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  bannerText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.accent,
    flex: 1,
  },
  chipsContainer: {
    marginBottom: SPACING.md,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.text,
    fontWeight: '500',
  },
  chipTextActive: {
    color: '#fff',
  },
  error: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.error,
    textAlign: 'center',
    marginTop: SPACING.xl,
  },
  empty: {
    alignItems: 'center',
    marginTop: SPACING.xxl,
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.textLight,
    marginTop: SPACING.md,
    textAlign: 'center',
  },
});
