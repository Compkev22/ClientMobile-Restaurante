import { Feather } from '@expo/vector-icons';
import { useEffect, useState, useLayoutEffect } from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { getOrderById } from '../../../shared/api/service.js';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { COLORS, FONT_SIZE, SHADOWS, SPACING } from '../../../shared/constants/theme.js';
import { formatCurrency, formatDate } from '../../../shared/utils/formatters.js';

export default function OrderDetailScreen({ route, navigation }) {
  const { orderRequest } = route.params;
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.navigate('MainTabs');
          }
        }}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const orderId = orderRequest.order?._id || orderRequest.order;
        const { data } = await getOrderById(orderId);
        setDetail(data.data);
      } catch {}
      setLoading(false);
    };
    fetchDetail();
  }, []);

  if (loading) return <LoadingSpinner />;

  const orderData = detail?.order;
  const items = detail?.items || [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>{orderRequest.branch?.name || 'Sucursal'}</Text>
        <View style={styles.row}>
          <Feather name="calendar" size={14} color={COLORS.accent} />
          <Text style={styles.info}>{formatDate(orderRequest.createdAt)}</Text>
        </View>
        <View style={styles.row}>
          <Feather name="tag" size={14} color={COLORS.accent} />
          <Text style={styles.info}>{orderRequest.orderType}</Text>
        </View>
        {orderRequest.deliveryAddress && (
          <View style={styles.row}>
            <Feather name="map-pin" size={14} color={COLORS.accent} />
            <Text style={styles.info}>{orderRequest.deliveryAddress}</Text>
          </View>
        )}
        <View style={styles.row}>
          <Feather name="info" size={14} color={COLORS.accent} />
          <Text style={styles.info}>Estado: {orderRequest.orderStatus}</Text>
        </View>
        <View style={styles.row}>
          <Feather name="credit-card" size={14} color={COLORS.accent} />
          <Text style={styles.info}>Pago: {orderRequest.paymentStatus}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Productos</Text>
        {items.map((item, i) => (
          <View key={i} style={styles.itemRow}>
            <Text style={styles.itemName}>{item.cantidad}x {item.productoId?.nombre || item.comboId?.ComboName || 'Item'}</Text>
            <Text style={styles.itemPrice}>{formatCurrency(item.subtotal)}</Text>
          </View>
        ))}
        {orderData?.discountApplied > 0 && (
          <View style={styles.itemRow}>
            <Text style={styles.discountLabel}>Descuento</Text>
            <Text style={styles.discountValue}>-{formatCurrency(orderData.discountApplied)}</Text>
          </View>
        )}
        <View style={styles.totalDivider} />
        <View style={styles.itemRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(orderData?.total ?? orderRequest.total)}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { padding: SPACING.lg },
  card: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.md,
    marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.sm,
  },
  title: { fontSize: FONT_SIZE.lg, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs, marginBottom: SPACING.xs },
  info: { fontSize: FONT_SIZE.sm, color: COLORS.textLight },
  sectionTitle: { fontSize: FONT_SIZE.md, fontWeight: 'bold', color: COLORS.text, marginBottom: SPACING.sm },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs },
  itemName: { fontSize: FONT_SIZE.sm, color: COLORS.text, flex: 1 },
  itemPrice: { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.text },
  discountLabel: { fontSize: FONT_SIZE.sm, color: COLORS.success },
  discountValue: { fontSize: FONT_SIZE.sm, fontWeight: '600', color: COLORS.success },
  totalDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: SPACING.sm },
  totalLabel: { fontSize: FONT_SIZE.md, fontWeight: 'bold', color: COLORS.text },
  totalValue: { fontSize: FONT_SIZE.lg, fontWeight: 'bold', color: COLORS.primary },
});
