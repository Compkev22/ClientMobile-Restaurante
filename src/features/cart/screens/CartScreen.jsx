import { Feather } from '@expo/vector-icons';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Button from '../../../shared/components/common/Button.jsx';
import QuantityStepper from '../../../shared/components/common/QuantityStepper.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { useBranchStore } from '../../../shared/store/branchStore.js';
import { useCartStore } from '../../../shared/store/cartStore.js';
import { formatCurrency } from '../../../shared/utils/formatters.js';

export default function CartScreen({ navigation }) {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const total = useMemo(
    () => items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0),
    [items]
  ); 
  const selectedBranch = useBranchStore((s) => s.selectedBranch);

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Feather name="shopping-cart" size={48} color={COLORS.textLight} />
        <Text style={styles.emptyText}>Tu carrito está vacío</Text>
        <Button title="Ir al menú" onPress={() => navigation.goBack()} style={{ marginTop: SPACING.md }} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {selectedBranch && (
          <View style={styles.branchBadge}>
            <Feather name="map-pin" size={14} color={COLORS.primary} />
            <Text style={styles.branchText}>{selectedBranch.name}</Text>
          </View>
        )}

        {items.map((item, index) => (
          <View key={`${item._id}-${index}`} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
              <TouchableOpacity onPress={() => removeItem(index)}>
                <Feather name="trash-2" size={16} color={COLORS.error} />
              </TouchableOpacity>
            </View>
            <Text style={styles.itemPrice}>Q{item.price} c/u</Text>
            <View style={styles.cardFooter}>
              <QuantityStepper
                value={item.quantity}
                onChange={(q) => updateQuantity(index, q)}
                min={1}
                max={20}
              />
              <Text style={styles.itemTotal}>Q{(item.price * item.quantity).toFixed(2)}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
        </View>
        <Button title="Continuar al pago" onPress={() => navigation.navigate('CheckoutType')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { padding: SPACING.lg, paddingBottom: 120 },
  emptyContainer: { flex: 1, backgroundColor: '#f5efe4', justifyContent: 'center', alignItems: 'center', padding: SPACING.lg },
  emptyText: { fontSize: FONT_SIZE.md, color: COLORS.textLight, marginTop: SPACING.md },
  branchBadge: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.xs,
    backgroundColor: COLORS.surface, borderRadius: 12, padding: SPACING.sm,
    marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.primary,
  },
  branchText: { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.primary },
  card: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.md,
    marginBottom: SPACING.sm, borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.sm,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xs },
  itemName: { fontSize: FONT_SIZE.md, fontWeight: 'bold', color: COLORS.text, flex: 1 },
  itemPrice: { fontSize: FONT_SIZE.sm, color: COLORS.textLight, marginBottom: SPACING.sm },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemTotal: { fontSize: FONT_SIZE.lg, fontWeight: 'bold', color: COLORS.primary },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: COLORS.surface, padding: SPACING.lg,
    borderTopWidth: 1, borderTopColor: COLORS.border, ...SHADOWS.md,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.md },
  totalLabel: { fontSize: FONT_SIZE.lg, fontWeight: 'bold', color: COLORS.text },
  totalValue: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.primary },
});
