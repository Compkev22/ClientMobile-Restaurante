import React, { useState, useEffect, useLayoutEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE, SHADOWS } from '../../../shared/constants/theme.js';
import { LoadingSpinner } from '../../../shared/components/common/Common.jsx';
import { getMyOrderRequests, cancelOrderRequest } from '../../../shared/api/service.js';
import { formatDate, formatCurrency } from '../../../shared/utils/formatters.js';

const STATUS_CONFIG = {
  Pendiente: { color: COLORS.warning, icon: 'clock' },
  'En Preparacion': { color: COLORS.primary, icon: 'loader' },
  Listo: { color: COLORS.success, icon: 'check-circle' },
  Entregado: { color: COLORS.textLight, icon: 'check' },
  Cancelado: { color: COLORS.error, icon: 'x-circle' },
};

const PAYMENT_CONFIG = {
  UNPAID: { color: COLORS.warning, label: 'No pagado' },
  PAID: { color: COLORS.success, label: 'Pagado' },
  REFUNDED: { color: COLORS.secondary, label: 'Reembolsado' },
};

export default function OrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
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

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await getMyOrderRequests();
      setOrders(data.data || []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchOrders(); }, []);

  const onCancel = (id) => {
    Alert.alert('Cancelar pedido', '¿Estás seguro de que quieres cancelar este pedido?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Sí, cancelar',
        style: 'destructive',
        onPress: async () => {
          try {
            await cancelOrderRequest(id);
            fetchOrders();
          } catch (err) {
            Alert.alert('Error', err.response?.data?.message || 'No se pudo cancelar');
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {loading ? (
        <LoadingSpinner />
      ) : orders.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="package" size={48} color={COLORS.textLight} />
          <Text style={styles.emptyText}>No tienes pedidos aún</Text>
        </View>
      ) : (
        orders.map((order) => {
          const status = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG.Pendiente;
          const payment = PAYMENT_CONFIG[order.paymentStatus] || PAYMENT_CONFIG.UNPAID;
          return (
            <TouchableOpacity
              key={order._id}
              style={styles.card}
              onPress={() => navigation.navigate('OrderDetail', { orderRequest: order })}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{order.branch?.name || 'Sucursal'}</Text>
                <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
                  <Feather name={status.icon} size={12} color="#fff" />
                  <Text style={styles.statusText}>{order.orderStatus}</Text>
                </View>
              </View>
              <View style={styles.cardRow}>
                <Text style={styles.cardInfo}>{order.orderType}</Text>
                <View style={[styles.paymentBadge, { backgroundColor: payment.color }]}>
                  <Text style={styles.paymentText}>{payment.label}</Text>
                </View>
              </View>
              <Text style={styles.cardInfo}>{formatDate(order.createdAt)} · {formatCurrency(order.total)}</Text>
              {order.orderStatus === 'En Preparacion' && (
                <TouchableOpacity style={styles.cancelButton} onPress={() => onCancel(order._id)}>
                  <Feather name="x" size={14} color={COLORS.error} />
                  <Text style={styles.cancelText}>Cancelar pedido</Text>
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5efe4' },
  content: { padding: SPACING.lg },
  header: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.lg },
  headerTitle: { fontSize: FONT_SIZE.xl, fontWeight: 'bold', color: COLORS.text },
  empty: { alignItems: 'center', marginTop: SPACING.xxl },
  emptyText: { fontSize: FONT_SIZE.md, color: COLORS.textLight, marginTop: SPACING.md },
  card: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.md,
    marginBottom: SPACING.sm, borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.sm,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xs },
  cardTitle: { fontSize: FONT_SIZE.md, fontWeight: 'bold', color: COLORS.text, flex: 1 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: FONT_SIZE.xs, fontWeight: '600', color: '#fff' },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xs },
  cardInfo: { fontSize: FONT_SIZE.sm, color: COLORS.textLight },
  paymentBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: 8 },
  paymentText: { fontSize: FONT_SIZE.xs, fontWeight: '600', color: '#fff' },
  cancelButton: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: SPACING.sm, alignSelf: 'flex-start' },
  cancelText: { fontSize: FONT_SIZE.sm, color: COLORS.error, fontWeight: '500' },
});
