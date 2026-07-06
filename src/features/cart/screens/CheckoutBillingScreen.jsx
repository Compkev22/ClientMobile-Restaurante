import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { createOrderRequest, sendInvoice } from '../../../shared/api/service.js';
import Button from '../../../shared/components/common/Button.jsx';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import Input from '../../../shared/components/common/Input.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { useCartStore } from '../../../shared/store/cartStore.js';
import { formatCurrency } from '../../../shared/utils/formatters.js';

export default function CheckoutBillingScreen({ navigation, route }) {
  const { orderType, deliveryAddress, couponCode, discountPercentage = 0 } = route.params;
  const [nit, setNit] = useState('');
  const [billEmail, setBillEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const { items, branchId, getTotal, clearCart } = useCartStore();

  const total = getTotal();
  const discount = discountPercentage ? (total * discountPercentage) / 100 : 0;
  const finalTotal = total - discount;
  const onConfirm = async () => {
    setLoading(true);
    try {
      const orderItems = items.map((item) => ({
        ...(item.type === 'Combo' ? { comboId: item._id } : { productoId: item._id }),
        cantidad: item.quantity,
      }));

      const result = await createOrderRequest({
        branch: branchId,
        orderType,
        deliveryAddress: orderType === 'DELIVERY' ? deliveryAddress : undefined,
        items: orderItems,
        couponCode: couponCode || undefined,
        nit: nit || undefined,
        billEmail: billEmail || undefined,
      });

      if (billEmail) {
        try {
          await sendInvoice(result.data.data.order, billEmail);
        } catch {}
      }

      clearCart();
      setConfirmed(true);
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || 'No se pudo crear el pedido');
    } finally {
      setLoading(false);
    }
  };

  if (confirmed) {
    return (
      <View style={styles.confirmContainer}>
        <Feather name="check-circle" size={64} color={COLORS.success} />
        <Text style={styles.confirmTitle}>Tu pedido fue registrado</Text>
        <Text style={styles.confirmText}>Te esperamos en la sucursal</Text>
        <Button
          title="Ver mis pedidos"
          onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Orders' }] })}
          style={{ marginTop: SPACING.xl }}
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Facturación (opcional)</Text>

      <Input
        label="NIT"
        placeholder="CF"
        value={nit}
        onChangeText={setNit}
      />
      <Input
        label="Correo para factura"
        placeholder="correo@ejemplo.com"
        value={billEmail}
        onChangeText={setBillEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total a pagar</Text>
        <Text style={styles.totalValue}>{formatCurrency(finalTotal)}</Text>
      </View>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <Button title="Confirmar pedido" onPress={onConfirm} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { padding: SPACING.lg },
  confirmContainer: { flex: 1, backgroundColor: '#f5efe4', justifyContent: 'center', alignItems: 'center', padding: SPACING.lg },
  confirmTitle: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.text, marginTop: SPACING.lg },
  confirmText: { fontSize: FONT_SIZE.md, color: COLORS.textLight, marginTop: SPACING.sm },
  title: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.lg },
  totalBox: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg,
    marginTop: SPACING.lg, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.sm,
  },
  totalLabel: { fontSize: FONT_SIZE.sm, color: COLORS.textLight },
  totalValue: { fontSize: FONT_SIZE.xxl, fontWeight: 'bold', color: COLORS.primary, marginTop: SPACING.xs },
});
