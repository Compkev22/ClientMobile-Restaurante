import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getCouponByCode } from '../../../shared/api/service.js';
import Button from '../../../shared/components/common/Button.jsx';
import Input from '../../../shared/components/common/Input.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { useCartStore } from '../../../shared/store/cartStore.js';
import { formatCurrency } from '../../../shared/utils/formatters.js';

export default function CheckoutCouponScreen({ navigation, route }) {
  const { orderType, deliveryAddress } = route.params;
  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const getTotal = useCartStore((s) => s.getTotal);
  const total = getTotal();

  const onApply = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await getCouponByCode(code.trim());
      setCoupon(data.data || data);
    } catch (err) {
      setError(err.response?.data?.message || 'Cupón no válido');
    } finally {
      setLoading(false);
    }
  };

  const discount = coupon ? (total * coupon.discountPercentage) / 100 : 0;
  const finalTotal = total - discount;

  const goNext = (couponCode) => {
    navigation.navigate('CheckoutPayment', {
      orderType,
      deliveryAddress,
      couponCode,
      discountPercentage: couponCode ? coupon.discountPercentage : 0,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>¿Tienes un cupón?</Text>

        <Input
          placeholder="Código de cupón"
          value={code}
          onChangeText={(v) => setCode(v.toUpperCase())}
          autoCapitalize="characters"
        />

        {error && <Text style={styles.error}>{error}</Text>}

        {coupon && (
          <View style={styles.couponBox}>
            <Text style={styles.couponCode}>{coupon.code}</Text>
            <Text style={styles.couponDiscount}>{coupon.discountPercentage}% de descuento</Text>
          </View>
        )}

        <Button title="Aplicar cupón" onPress={onApply} loading={loading} disabled={!code.trim()} />

        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
          {coupon && (
            <>
              <Text style={styles.discountLabel}>Descuento</Text>
              <Text style={styles.discountValue}>-{formatCurrency(discount)}</Text>
            </>
          )}
          <View style={styles.totalDivider} />
          <Text style={styles.finalLabel}>Total</Text>
          <Text style={styles.finalValue}>{formatCurrency(finalTotal)}</Text>
        </View>

        <Button
          title="Continuar sin cupón"
          variant="secondary"
          onPress={() => goNext(null)}
          style={{ marginTop: SPACING.sm }}
        />
        {coupon && (
          <Button
            title="Continuar con cupón"
            onPress={() => goNext(coupon.code)}
            style={{ marginTop: SPACING.sm }}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { flex: 1, padding: SPACING.lg, justifyContent: 'center' },
  title: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.lg },
  error: { fontSize: FONT_SIZE.sm, color: COLORS.error, marginBottom: SPACING.md, textAlign: 'center' },
  couponBox: {
    backgroundColor: '#fdecef', borderRadius: 12, padding: SPACING.md,
    marginBottom: SPACING.md, alignItems: 'center',
  },
  couponCode: { fontSize: FONT_SIZE.lg, fontWeight: 'bold', color: COLORS.text, letterSpacing: 2 },
  couponDiscount: { fontSize: FONT_SIZE.sm, color: COLORS.primary, marginTop: SPACING.xs },
  totalBox: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg,
    marginTop: SPACING.lg, borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.sm,
  },
  totalLabel: { fontSize: FONT_SIZE.sm, color: COLORS.textLight },
  totalValue: { fontSize: FONT_SIZE.lg, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.sm },
  discountLabel: { fontSize: FONT_SIZE.sm, color: COLORS.success },
  discountValue: { fontSize: FONT_SIZE.lg, fontWeight: '600', color: COLORS.success, marginBottom: SPACING.sm },
  totalDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: SPACING.sm },
  finalLabel: { fontSize: FONT_SIZE.md, fontWeight: 'bold', color: COLORS.text },
  finalValue: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.primary },
});
